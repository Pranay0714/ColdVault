'use client';

import AccountForm from '../account-form';

import {useEffect,useRef,useState} from 'react';
import {Snowflake,LayoutDashboard,Warehouse,Users,Package,ChartNoAxesCombined,Plus,Search,Download,Thermometer,X,History} from 'lucide-react';
import {cost,load,seed,holding,remaining,statusLabel,stock,bookingRevision,receiptTimestamp,storageCharge} from '../model.mjs';

const pages = [
  ['Overview',LayoutDashboard],['Chambers',Warehouse],['Customers',Users],['Bookings',Package],['Reports',ChartNoAxesCombined],['History',History],
];
const kg = n => new Intl.NumberFormat('en-IN').format(n) + ' kg';
const money = n => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(n);
const movementTime = new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',dateStyle:'medium',timeStyle:'short'});
const indiaDate = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'});
const actionTitles = {billing:'Booking charges',payment:'Record payment',receive:'Receive stock',release:'Release stock',cancel:'Cancel reservation'};
const titles = {bookings:'booking',customers:'customer',chambers:'chamber'};

export default function Home() {
  const [asOf,setAsOf] = useState(null);
  const [page,setPage] = useState('Overview');
  const [data,setData] = useState(seed);
  const [query,setQuery] = useState('');
  const [pickupFilter,setPickupFilter] = useState('all');
  const [customerId,setCustomerId] = useState(null);
  const [filter,setFilter] = useState('All statuses');
  const [dialog,setDialog] = useState(null);
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState('');
  const [notice,setNotice] = useState('');
  const [sessionError,setSessionError] = useState('');
  const [access,setAccess] = useState('loading');
  const ready = access === 'ready';
  const modal = useRef(null);

  useEffect(() => {
    const update = () => setAsOf(new Date().toISOString());
    update();
    const timer = setInterval(update,15000);
    return () => clearInterval(timer);
  },[]);

  useEffect(() => {
    let active = true;
    async function start() {
      try {
        const response = await fetch('/api/workspace');
        if ((response.status === 401 || response.status === 403)) {
          if (active) setAccess('signin');
          return;
        }
        if (!response.ok) throw Error();
        const records = await response.json();
        if (active) setData(records);
        if (active) setAccess('ready');
      } catch {
        if (active) setAccess('unavailable');
      }
    }
    start();
    return () => { active = false; };
  },[]);

  useEffect(() => {
    if(dialog && modal.current && !modal.current.open) modal.current.showModal();
    if(!dialog && modal.current?.open) modal.current.close();
  },[dialog]);

  const nameOf = (type,id) => data[type].find(record=>record.id===id)?.name ?? 'Unknown';
  const capacity = data.chambers.reduce((sum,c)=>sum+c.capacity,0);
  const {stored,reserved} = stock(data);
  const occupied = stored + reserved;
  const customer = data.customers.find(record=>record.id===customerId);
  const today = indiaDate.format(asOf ? new Date(asOf) : new Date());
  const invoicesByBooking = new Map();
  for (const invoice of data.invoices ?? []) {
    if (!invoicesByBooking.has(invoice.booking)) invoicesByBooking.set(invoice.booking,[]);
    invoicesByBooking.get(invoice.booking).push(invoice);
  }
  const invoicesFor = booking => invoicesByBooking.get(booking.id) ?? [];
  const remainingCharge = booking => booking.status==='Active'
    ? storageCharge(remaining(booking),booking.rate,booking.receivedAt,asOf) : null;
  const activeCount = data.bookings.filter(b=>b.status==='Active').length;
  const usage = capacity ? Math.round(occupied/capacity*100) : 0;
  const search = query.trim().toLowerCase();
  const matches = (...values) => values.some(value => value.toLowerCase().includes(search));
  const visibleCustomers = data.customers.filter(c=>matches(c.name,c.phone ?? '',c.email ?? '',c.business ?? ''));
  const visible = data.bookings.filter(b => (filter==='All statuses' || b.status===filter) &&
    (pickupFilter==='all' || (holding(b) && b.pickup && (
      pickupFilter==='today' ? b.pickup===today : pickupFilter==='overdue' ? b.pickup<today : b.pickup>today))) &&
    matches(b.id,b.product,nameOf('customers',b.customer),nameOf('chambers',b.chamber)));

  function navigate(next) {
    setPage(next);
    setQuery('');
    setFilter('All statuses');
    setPickupFilter('all');
    setCustomerId(null);
  }

  function open(type, record) {
    setError('');
    setAsOf(new Date().toISOString());
    setDialog({type,record,mutation:crypto.randomUUID()});
  }

  async function logout() {
    setSessionError('');
    try {
      const response = await fetch('/api/auth/logout',{method:'POST'});
      if (!response.ok) throw Error();
      setDialog(null);
      setData(seed);
      setAccess('signin');
    } catch {
      setSessionError('Could not sign out. Try again.');
    }
  }

  async function save(event) {
    event.preventDefault();
    if(busy || !ready) return;
    setBusy(true);
    setError('');
    const values = Object.fromEntries(new FormData(event.currentTarget));
    for(const key of ['quantity','days','rate','temp','capacity','amount']) {
      if(key in values) values[key] = values[key] === '' ? undefined : Number(values[key]);
    }
    if ('dailyRate' in values) values.dailyRate = values.dailyRate === '' ? null : Number(values.dailyRate);
    if (dialog.type === 'release') values.expectedRemaining = remaining(dialog.record);
    const action = {type:dialog.type,mutation:dialog.mutation,input:values,id:dialog.record?.id,expectedRevision:dialog.record ? bookingRevision(dialog.record) : undefined};
    try {
      const response = await fetch('/api/workspace',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(action)});
      if (response.status===401) {
        setDialog(null);
        setData(seed);
        setAccess('signin');
        return;
      }
      if (response.status===409) {
        const latest = await fetch('/api/workspace');
        if (!latest.ok) throw Error('This record changed. Reload before trying again.');
        setData(await latest.json());
        setDialog(null);
        setNotice('The record changed. Review the latest values before trying again.');
        return;
      }
      const next = await response.json();
      if (!response.ok) throw Error(next.error || 'Unable to save.');
      setData(next);
      setAsOf(new Date().toISOString());
      if (dialog.type === 'release') {
        const invoice = (next.invoices ?? []).find(item=>item.booking===dialog.record.id);
        setNotice(invoice ? kg(invoice.quantity)+' released · '+money(invoice.total/100)+' invoiced.' : 'Storage released.');
        setDialog({type:'billing',record:next.bookings.find(booking=>booking.id===dialog.record.id)});
      } else {
        const received = dialog.type==='receive' || (dialog.type==='bookings' && !dialog.record && values.intake==='received');
        setNotice(received ? 'Stock received. Day-one charges are now shown in Bookings.' : 'Saved successfully.');
        setDialog(null);
      }
    } catch (error) { setError(error.message); }
    finally { setBusy(false); }
  }

  function exportCsv() {
    const escape = value => {
      const raw = String(value);
      const safe = typeof value==='string' && (/^[\s]*[=+@-]/.test(raw) || /^[\t\r\n]/.test(raw)) ? "'" + raw : raw;
      return '"' + safe.replaceAll('"','""') + '"';
    };
    const rows = [['Booking','Customer','Product','Chamber','Weight (kg)','Days','Rate (INR/kg/day)','Reservation estimate (INR)','Released invoiced (INR)','Released outstanding (INR)','Remaining accrued (INR)','Accrued as of','Status','Remaining (kg)','Expected pickup'],
      ...visible.map(b=>[b.id,nameOf('customers',b.customer),b.product,nameOf('chambers',b.chamber),b.quantity,b.days,b.rate,b.status==='Reserved' ? cost(b).toFixed(2) : '',
        (invoicesFor(b).reduce((sum,i)=>sum+i.total,0)/100).toFixed(2),
        (invoicesFor(b).reduce((sum,i)=>sum+i.total-i.paid,0)/100).toFixed(2),
        remainingCharge(b) ? (remainingCharge(b).total/100).toFixed(2) : '',asOf ?? '',statusLabel(b.status),remaining(b),b.pickup ?? ''])];
    const url = URL.createObjectURL(new Blob([rows.map(row=>row.map(escape).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
    const link = document.createElement('a');
    link.href=url;
    link.download='coldvault-bookings.csv';
    link.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }

  const heading = {Overview:'Operations overview',Chambers:'Storage chambers',Customers:'Customers',Bookings:'Storage bookings',Reports:'Billing reports',History:'Inventory movement history'}[page];
  const description = {Overview:'Track chamber capacity, customer inventory, and storage bookings.',Chambers:'Set chamber temperatures and keep track of available space.',Customers:'Manage the businesses storing products in your facility.',Bookings:'Book storage, check fees, and release inventory.',Reports:'Review storage fees and export booking records.',History:'Track reservations, receipts, transfers, adjustments, and releases.'}[page];
  const addType = page==='Chambers' ? 'chambers' : page==='Customers' ? 'customers' : 'bookings';

  if (!ready) {
    const unavailable = access === 'unavailable';
    return <main className="authShell">
      <section className="authPanel">
        <div className="brand"><span className="brandIcon"><Snowflake size={21} aria-hidden="true"/></span><span>ColdVault</span></div>
        <a className="backToSite" href="/">Back to ColdVault</a>
        <h1>{unavailable ? 'Workspace unavailable' : 'Admin sign-in'}</h1>
        {access === 'loading' && <p role="status">Checking workspace access…</p>}
        {access === 'signin' && <AccountForm embedded/>}
        {unavailable && <><p>ColdVault could not connect to your workspace.</p><button className="secondary" onClick={()=>window.location.reload()}>Retry connection</button></>}
      </section>
    </main>;
  }

  return <div className="shell">
    <header className="top">
      <a href="/" className="brand" aria-label="ColdVault home"><span className="brandIcon"><Snowflake size={21} aria-hidden="true"/></span><span>ColdVault</span></a>
      <nav className="headerIsland" aria-label="Workspace">
        {pages.map(([label,Icon])=><button key={label} type="button" aria-current={page===label?'page':undefined} onClick={()=>navigate(label)}><Icon size={17} aria-hidden="true"/><span>{label}</span></button>)}
      </nav>
      <div className="account">
        <span className="tag">Admin</span><button className="secondary" onClick={logout}>Sign out</button>
      </div>
    </header>
    <main>
      <div className="content">
        <div className="heading"><div><h1>{heading}</h1><p>{description}</p></div>{page==='Reports'?<button className="primary" onClick={exportCsv}><Download size={17}/> Export CSV</button>:page==='History'?null:<button className="primary" disabled={!ready} onClick={()=>open(addType)}><Plus size={19}/> New {titles[addType]}</button>}</div>
        {sessionError && <p className="notice" role="alert">{sessionError}</p>}
        {notice && <div className="notice" role="status">{notice}<button className="icon" aria-label="Dismiss message" onClick={()=>setNotice('')}><X size={16}/></button></div>}
        {page==='Overview' && <>
          <section className="panel capacityPanel">
            <div className="sectionHead"><div><h2>Storage floor</h2><p>{data.chambers.length} chambers · {activeCount} active bookings</p></div><button className="secondary" onClick={()=>navigate('Chambers')}>Chamber register</button></div>
            <div className="capacityLayout">
              <div className="chambers">{data.chambers.slice(0,4).map(c=><Chamber key={c.id} c={c} balance={stock(data,c.id)} onEdit={()=>open('chambers',c)}/>)}</div>
              <article className="facility">
                <span className="facilityLabel">Available storage</span>
                <strong className="facilityTotal">{kg(capacity-occupied)}</strong>
                <progress value={occupied} max={capacity || 1} aria-label="Reserved and occupied facility capacity"/>
                <span className="facilityUsage">{usage}% committed</span>
                <dl><div><dt>In storage</dt><dd>{kg(stored)}</dd></div><div><dt>Reserved</dt><dd>{kg(reserved)}</dd></div><div><dt>Total capacity</dt><dd>{kg(capacity)}</dd></div><div><dt>Customers</dt><dd>{data.customers.length}</dd></div></dl>
              </article>
            </div>
          </section>
        </>}
        {page==='Chambers' && <section className="panel"><div className="sectionHead"><h2>All chambers</h2><SearchBox query={query} setQuery={setQuery}/></div><div className="chambers">{data.chambers.filter(c=>matches(c.name)).map(c=><Chamber key={c.id} c={c} balance={stock(data,c.id)} onEdit={()=>open('chambers',c)}/>)}</div>{!data.chambers.some(c=>matches(c.name)) && <p className="empty">No chambers found.</p>}</section>}
        {page==='Customers' && customer && <CustomerAccount customer={customer} data={data} nameOf={nameOf} onBack={()=>setCustomerId(null)} onPayment={invoice=>open('payment',invoice)} onEdit={()=>open('customers',customer)} onEditBooking={booking=>open('bookings',booking)} onHistory={id=>{navigate('History');setQuery(id);}}/>}
        {page==='Customers' && !customer && <section className="panel"><div className="sectionHead"><h2>Customer directory</h2><SearchBox query={query} setQuery={setQuery}/></div><div className="tableWrap"><table><thead><tr><th>Customer</th><th>Phone</th><th>Active bookings</th><th>Stored weight</th><th>Action</th></tr></thead><tbody>{visibleCustomers.map(c=>{
          const bookings=data.bookings.filter(b=>b.customer===c.id && b.status==='Active');
          return <tr key={c.id}><td><button className="secondary" onClick={()=>setCustomerId(c.id)}>{c.name}</button>{c.business&&<small>{c.business}</small>}</td><td>{c.phone || '—'}</td><td>{bookings.length}</td><td>{kg(bookings.reduce((sum,b)=>sum+remaining(b),0))}</td><td><button className="secondary" onClick={()=>open('customers',c)}>Edit</button></td></tr>;
        })}</tbody></table></div>{!visibleCustomers.length && <p className="empty">No customers found.</p>}</section>}
        {page==='History' && <MovementHistory entries={(data.movements ?? []).filter(entry=>matches(entry.booking,entry.product,entry.type,entry.actor,entry.fromName ?? '',entry.toName ?? '',...[entry.from,entry.to].filter(Boolean).map(id=>nameOf('chambers',id))))} nameOf={nameOf} query={query} setQuery={setQuery}/>}
        {page==='Reports' && <div className="stats report"><article className="stat"><span>Released invoiced</span><strong>{money(visible.reduce((sum,b)=>sum+invoicesFor(b).reduce((total,i)=>total+i.total,0),0)/100)}</strong><small>Issued charges for the selected bookings</small></article><article className="stat"><span>Records</span><strong>{visible.length}</strong><small>Included in the CSV export</small></article></div>}
        {['Overview','Bookings','Reports'].includes(page) && <section className="panel"><div className="sectionHead"><div><h2>{page==='Overview'?'Recent bookings':'Booking records'}</h2><p>{page==='Overview'?'Latest customer inventory movements':'Search by customer, product, booking ID or chamber'}</p></div>
          {page==='Overview'?<button className="secondary" onClick={()=>navigate('Bookings')}>View bookings</button>:<div className="filters"><SearchBox query={query} setQuery={setQuery}/><select value={filter} onChange={e=>setFilter(e.target.value)} aria-label="Booking status"><option>All statuses</option><option>Reserved</option><option value="Active">In storage</option><option>Released</option><option>Cancelled</option></select><select aria-label="Pickup date filter" value={pickupFilter} onChange={e=>setPickupFilter(e.target.value)}><option value="all">All pickups</option><option value="today">Due today</option><option value="upcoming">Upcoming</option><option value="overdue">Overdue</option></select></div>}</div>
          <div className="tableWrap"><table><thead><tr><th>Booking / Product</th><th>Customer</th><th>Chamber</th><th>Booked weight</th><th>Remaining</th><th>Expected pickup</th><th>Released charges</th><th>Remaining storage</th><th>Status</th>{page==='Bookings'&&<th>Action</th>}</tr></thead><tbody>{(page==='Overview'?visible.slice(0,5):visible).map(b=><tr key={b.id}><td><strong>{b.product}</strong><small>{b.id}</small></td><td>{nameOf('customers',b.customer)}</td><td>{nameOf('chambers',b.chamber)}</td><td>{kg(b.quantity)}</td><td>{kg(remaining(b))}</td><td>{b.pickup || '—'}{holding(b)&&b.pickup&&b.pickup<=today&&<small>{b.pickup===today?'Due today':'Overdue'}</small>}</td><td><button className="secondary" onClick={()=>open('billing',b)}>{invoicesFor(b).length ? money(invoicesFor(b).reduce((sum,i)=>sum+i.total,0)/100) : 'View charges'}</button></td><td>{remainingCharge(b)?<>{money(remainingCharge(b).total/100)}<small>{remainingCharge(b).days} billed days so far</small></>:b.status==='Reserved'?<>{money(cost(b))}<small>Estimate · billing starts on receipt</small></>:b.status==='Active'?'Receipt date needed':'—'}</td><td><span className={'status '+b.status.toLowerCase()}>{statusLabel(b.status)}</span></td>{page==='Bookings'&&<td><div className="recordActions"><button className="secondary" onClick={()=>{navigate('History');setQuery(b.id);}}>History</button>{holding(b)&&<button className="secondary" onClick={()=>open('bookings',b)}>Edit</button>}{b.status==='Reserved'&&<><button className="secondary" onClick={()=>open('receive',b)}>Receive</button><button className="secondary" onClick={()=>open('cancel',b)}>Cancel reservation</button></>}{b.status==='Active'&&<button className="secondary" disabled={!ready} onClick={()=>open('release',b)}>Release</button>}</div></td>}</tr>)}</tbody></table></div>
          {!visible.length&&<p className="empty">No bookings match your filters.</p>}
        </section>}
      </div>
    </main>
    <dialog ref={modal} onCancel={e=>{e.preventDefault();if(!busy)setDialog(null);}}>
      {dialog?.type==='billing' ? <div className="bookingBilling">
        <div className="dialogHead"><h2>Charges for {dialog.record.id}</h2><button type="button" className="icon" aria-label="Close" onClick={()=>setDialog(null)}><X size={20}/></button></div>
        <BookingCharges booking={dialog.record} invoices={invoicesFor(dialog.record)} asOf={asOf}/>
        <div className="actions"><button className="secondary" onClick={()=>{const id=dialog.record.customer;setDialog(null);navigate('Customers');setCustomerId(id);}}>Open customer account</button></div>
      </div> : dialog&&<form onSubmit={save}><div className="dialogHead"><h2>{actionTitles[dialog.type] ?? (dialog.record?'Edit ':'New ')+titles[dialog.type]}</h2><button type="button" className="icon" aria-label="Close" disabled={busy} onClick={()=>setDialog(null)}><X size={20}/></button></div>
        {dialog.type==='release'?<ReleasePreview booking={dialog.record} today={today} asOf={asOf}/>:dialog.type==='payment'?<>
          <p>Outstanding amount: {money((dialog.record.total-dialog.record.paid)/100)}</p>
          <Field name="amount" label="Payment amount (₹)" min={.01} max={(dialog.record.total-dialog.record.paid)/100} step=".01"/>
        </>:dialog.type==='receive'?<p>Confirm receipt of {kg(remaining(dialog.record))} of {dialog.record.product}. Billing starts today.</p>:
        dialog.type==='cancel'?<p>Cancel this reservation and free {kg(remaining(dialog.record))} of chamber capacity?</p>:
        dialog.type==='bookings'?<BookingFields booking={dialog.record} data={data} today={today} nameOf={nameOf}/>:dialog.type==='customers'?<>
          <Field value={dialog.record?.name} name="name" label="Customer name"/>
          <label>Phone number<input name="phone" type="tel" autoComplete="tel" maxLength={30} required defaultValue={dialog.record?.phone}/></label>
          <label>Email (optional)<input name="email" type="email" autoComplete="email" maxLength={254} defaultValue={dialog.record?.email}/></label>
          <label>Business name (optional)<input name="business" autoComplete="organization" maxLength={120} defaultValue={dialog.record?.business}/></label>
          <label>Address (optional)<textarea name="address" autoComplete="street-address" maxLength={300} rows={3} defaultValue={dialog.record?.address}/></label>
        </>:<>
          <Field value={dialog.record?.name} name="name" label="Chamber name"/>
          <div className="formRow"><Field value={dialog.record?.temp} name="temp" label="Set temperature (°C)" min={-100} max={40} step=".1"/><Field value={dialog.record?.capacity} name="capacity" label="Capacity (kg)" min={1} max={1000000}/></div>
          <label>Default storage rate (₹ per kg per day)<input type="number" name="dailyRate" min="0" max="100000" step=".01" defaultValue={dialog.record?.dailyRate}/></label>
          <p>Used for new bookings. Leave blank to enter the rate on each booking.</p>
        </>}
        {error&&<p className="error" role="alert">{error}</p>}
        <div className="actions"><button type="button" className="secondary" disabled={busy} onClick={()=>setDialog(null)}>Cancel</button><button className="primary" disabled={busy}>{busy?'Saving…':(actionTitles[dialog.type] ?? 'Save '+titles[dialog.type])}</button></div>
      </form>}
    </dialog>
  </div>;
}

function BookingFields({booking,data,today,nameOf}) {
  const [chamberId,setChamberId] = useState(booking?.chamber ?? '');
  const [rate,setRate] = useState(booking?.rate?.toString() ?? '');
  const stored = booking?.status==='Active';
  const hasReleased = Boolean(booking && remaining(booking)<booking.quantity);
  const chamber = data.chambers.find(item=>item.id===chamberId);

  function changeChamber(event) {
    const id = event.target.value;
    setChamberId(id);
    if (!stored) setRate(data.chambers.find(item=>item.id===id)?.dailyRate?.toString() ?? '');
  }
  return <>
    {hasReleased ? <label>Customer<input value={nameOf('customers',booking.customer)} readOnly/><input type="hidden" name="customer" value={booking.customer}/></label> :
      <label>Customer<select name="customer" required defaultValue={booking?.customer ?? ''}><option value="" disabled>Select a customer</option>{data.customers.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label>}
    <label>Chamber<select name="chamber" required value={chamberId} onChange={changeChamber}><option value="" disabled>Select a chamber</option>{data.chambers.map(c=><option key={c.id} value={c.id}>{c.name} · {kg(c.capacity-load(data,c.id)+(booking?.chamber===c.id ? remaining(booking) : 0))} available</option>)}</select></label>
    <Field value={booking?.product} name="product" label="Product"/>
    <div className="formRow"><Field value={booking?.quantity} name="quantity" label="Booked weight (kg)" min={1} max={1000000} readOnly={stored}/><Field value={booking?.days} name="days" label="Planned days" min={1} max={3650}/></div>
    <label>Agreed rate (₹ per kg per day)<input type="number" name="rate" required min="0" max="100000" step=".01" value={rate} readOnly={stored} onChange={event=>setRate(event.target.value)}/></label>
    <p>{stored ? 'The received weight and agreed rate are locked after receipt.' : chamber?.dailyRate !== undefined ? 'Chamber default: '+money(chamber.dailyRate)+' per kg per day. You can override it before receipt.' : 'Enter the agreed daily rate for this booking.'}</p>
    {stored && !booking.receivedAt && <label>Original receipt date<input type="date" name="receivedDate" max={today}/></label>}
    {!booking && <label>Stock arrival<select name="intake" defaultValue="received">
      <option value="received">Received today · start billing</option>
      <option value="reserved">Reserve for later</option>
    </select></label>}
    <label>Expected pickup<input type="date" name="pickup" defaultValue={booking?.pickup ?? ''}/></label>
  </>;
}

function ReleasePreview({booking,today,asOf}) {
  const left = remaining(booking);
  const [quantity,setQuantity] = useState(String(left));
  const [date,setDate] = useState('');
  const picked = Number(quantity);
  const receivedAt = booking.receivedAt ?? receiptTimestamp(date);
  const valid = Number.isInteger(picked) && picked >= 1 && picked <= left;
  const pickup = valid ? storageCharge(picked,booking.rate,receivedAt,asOf) : null;
  const after = valid ? storageCharge(left-picked,booking.rate,receivedAt,asOf) : null;
  return <>
    <p>{kg(left)} of {booking.product} is in storage.</p>
    <label>Weight to release (kg)<input name="quantity" type="number" required min={1} max={left} step={1} value={quantity} onChange={event=>setQuantity(event.target.value)}/></label>
    {!booking.receivedAt && <label>Original receipt date<input name="receivedDate" type="date" required max={today} value={date} onChange={event=>setDate(event.target.value)}/></label>}
    <dl className="billingDetails" aria-live="polite">
      <div><dt>{valid && picked<left ? 'Partial release charge' : 'Pickup charge'}</dt><dd>{pickup ? money(pickup.total/100) : '—'}</dd></div>
      {pickup && <div><dt>Charge calculation</dt><dd>{kg(picked)} × {pickup.days} days × {money(booking.rate)}</dd></div>}
      <div><dt>Weight still in storage</dt><dd>{valid ? kg(left-picked) : '—'}</dd></div>
      <div><dt>Remaining charge so far</dt><dd>{after ? money(after.total/100) : valid && picked===left ? money(0) : '—'}</dd></div>
    </dl>
    <p>Remaining stock keeps accruing from its original receipt date. Each storage date counts as one day, from receipt through pickup in IST.</p>
  </>;
}

function BookingCharges({booking,invoices,asOf}) {
  const left = remaining(booking);
  const accrued = booking.status==='Active' ? storageCharge(left,booking.rate,booking.receivedAt,asOf) : null;
  const invoiced = invoices.reduce((sum,invoice)=>sum+invoice.total,0);
  const paid = invoices.reduce((sum,invoice)=>sum+invoice.paid,0);
  return <>
    <p>{booking.product} · {kg(booking.quantity)} originally booked</p>
    <dl className="billingDetails">
      <div><dt>Total released charges</dt><dd>{money(invoiced/100)}</dd></div>
      <div><dt>Paid</dt><dd>{money(paid/100)}</dd></div>
      <div><dt>Outstanding for released stock</dt><dd>{money((invoiced-paid)/100)}</dd></div>
      <div><dt>{booking.status==='Reserved'?'Reserved weight':'Weight still in storage'}</dt><dd>{kg(left)}</dd></div>
      {booking.status==='Reserved' && <div><dt>Reservation estimate</dt><dd>{money(cost(booking))}</dd></div>}
      {booking.status==='Active' && <div><dt>Remaining charge so far</dt><dd>{accrued ? money(accrued.total/100) : 'Receipt date needed'}</dd></div>}
    </dl>
    {accrued && <p>{accrued.days} billed days at {money(booking.rate)} per kg per day, as of {movementTime.format(new Date(asOf))} IST. This amount becomes payable when that stock is collected.</p>}
    {invoices.length ? <div className="tableWrap"><table>
      <thead><tr><th>Pickup</th><th>Weight</th><th>Days</th><th>Charge</th><th>Outstanding</th></tr></thead>
      <tbody>{invoices.map((invoice,index)=><tr key={invoice.id}>
        <td>{invoice.releaseType ?? (booking.status==='Released' && index===0 ? invoice.quantity===booking.quantity?'Full release':'Final release' : 'Partial release')}<small>{movementTime.format(new Date(invoice.releasedAt))} IST</small></td>
        <td>{kg(invoice.quantity)}</td><td>{invoice.days}<small>{money(invoice.rate)} / kg / day</small></td><td>{money(invoice.total/100)}</td><td>{money((invoice.total-invoice.paid)/100)}</td>
      </tr>)}</tbody>
    </table></div> : <p>No pickup invoices have been recorded.</p>}
  </>;
}

function CustomerAccount({customer,data,nameOf,onBack,onPayment,onHistory,onEdit,onEditBooking}) {
  const bookings = data.bookings.filter(booking=>booking.customer===customer.id);
  const ids = new Set(bookings.map(booking=>booking.id));
  const invoices = (data.invoices ?? []).filter(invoice=>invoice.customer===customer.id);
  const released = (data.movements ?? []).filter(entry=>(entry.customer===customer.id || (!entry.customer && ids.has(entry.booking))) && ['Released','Partial release'].includes(entry.type));
  const stored = bookings.reduce((sum,booking)=>sum+(booking.status==='Active'?remaining(booking):0),0);
  const outstanding = invoices.reduce((sum,invoice)=>sum+invoice.total-invoice.paid,0);
  return <>
    <section className="panel">
      <div className="sectionHead"><div><h2>{customer.name}</h2><p>{kg(stored)} in storage · {money(outstanding/100)} outstanding</p></div><div className="recordActions"><button className="secondary" onClick={onEdit}>Edit customer</button><button className="secondary" onClick={onBack}>Back to customers</button></div></div>
      <dl className="customerContact">
        <div><dt>Phone</dt><dd>{customer.phone || 'Not provided'}</dd></div>
        <div><dt>Email</dt><dd>{customer.email || 'Not provided'}</dd></div>
        <div><dt>Business</dt><dd>{customer.business || 'Not provided'}</dd></div>
        <div><dt>Address</dt><dd>{customer.address || 'Not provided'}</dd></div>
      </dl>
      <div className="tableWrap"><table><thead><tr><th>Booking</th><th>Product</th><th>Chamber</th><th>Remaining</th><th>Status</th><th>Activity</th></tr></thead><tbody>
        {bookings.map(booking=><tr key={booking.id}><td>{booking.id}</td><td>{booking.product}</td><td>{nameOf('chambers',booking.chamber)}</td><td>{kg(remaining(booking))}</td><td>{statusLabel(booking.status)}</td><td><div className="recordActions"><button className="secondary" onClick={()=>onHistory(booking.id)}>History</button>{holding(booking)&&<button className="secondary" onClick={()=>onEditBooking(booking)}>Edit booking</button>}</div></td></tr>)}
      </tbody></table></div>
      {!bookings.length && <p className="empty">No bookings for this customer.</p>}
    </section>
    <section className="panel">
      <div className="sectionHead"><div><h2>Release history</h2><p>Recorded pickup dates and quantities.</p></div></div>
      {released.length ? <div className="tableWrap"><table><thead><tr><th>Pickup (IST)</th><th>Booking</th><th>Product</th><th>Quantity</th></tr></thead><tbody>
        {released.map(entry=><tr key={entry.id}><td>{movementTime.format(new Date(entry.at))}</td><td>{entry.booking}</td><td>{entry.product}</td><td>{kg(entry.quantity)}</td></tr>)}
      </tbody></table></div> : <p className="empty">No releases recorded for this customer.</p>}
    </section>
    <section className="panel">
      <div className="sectionHead"><div><h2>Storage invoices</h2><p>Each invoice shows the rate and days applied at release.</p></div></div>
      {invoices.length ? <div className="tableWrap"><table><thead><tr><th>Invoice / Booking</th><th>Released (IST)</th><th>Weight × days</th><th>Charge</th><th>Paid</th><th>Outstanding</th><th>Action</th></tr></thead><tbody>
        {invoices.map(invoice=><tr key={invoice.id}><td>INV-{invoice.id.slice(0,8).toUpperCase()}<small>{invoice.booking} · {invoice.product}</small></td><td>{movementTime.format(new Date(invoice.releasedAt))}<small>{invoice.releaseType ?? 'Release'}</small></td><td>{kg(invoice.quantity)} × {invoice.days}<small>{money(invoice.rate)} / kg / day</small></td><td>{money(invoice.total/100)}</td><td>{money(invoice.paid/100)}</td><td>{money((invoice.total-invoice.paid)/100)}</td><td>{invoice.paid<invoice.total?<button className="secondary" onClick={()=>onPayment(invoice)}>Record payment</button>:'Paid'}</td></tr>)}
      </tbody></table></div> : <p className="empty">No invoices recorded for this customer.</p>}
      {released.length>invoices.length && <p className="empty">Older releases without billing records are excluded from the balance.</p>}
    </section>
  </>;
}

function MovementHistory({entries,nameOf,query,setQuery}) {
  return <section className="panel">
    <div className="sectionHead"><div><h2>Movement log</h2><p>Events recorded after inventory history was enabled.</p></div><SearchBox query={query} setQuery={setQuery}/></div>
    {entries.length ? <div className="tableWrap"><table>
      <thead><tr><th>Time (IST)</th><th>Booking / Product</th><th>Event</th><th>Weight</th><th>From</th><th>To</th><th>Staff</th></tr></thead>
      <tbody>{entries.map(entry=><tr key={entry.id}>
        <td>{movementTime.format(new Date(entry.at))}</td><td><strong>{entry.product}</strong><small>{entry.booking}</small></td>
        <td>{entry.type}</td><td>{kg(entry.quantity)}</td><td>{entry.fromName ?? (entry.from ? nameOf('chambers',entry.from) : '—')}</td>
        <td>{entry.toName ?? (entry.to ? nameOf('chambers',entry.to) : '—')}</td><td>{entry.actor}</td>
      </tr>)}</tbody>
    </table></div> : <p className="empty">{query?'No movements match your search.':'No movements recorded yet.'}</p>}
  </section>;
}

function SearchBox({query,setQuery}) {
  return <label className="search"><Search size={17}/><input aria-label="Search records" placeholder="Search records" value={query} onChange={event=>setQuery(event.target.value)}/></label>;
}

function Field({name,label,min,max,step,value,readOnly}) {
  return <label>{label}<input name={name} defaultValue={value} readOnly={readOnly} required type={min===undefined?'text':'number'} maxLength={min===undefined?80:undefined} min={min} max={max} step={step}/></label>;
}

function Chamber({c,balance,onEdit}) {
  const used = balance.stored + balance.reserved;
  const pct=Math.round(used/c.capacity*100);
  return <article className="chamber">
    <div className="chamberTop"><h3>{c.name}</h3><span className="temperature" title="Temperature setpoint"><Thermometer size={15}/>{c.temp}°C</span></div>
    <div className="chamberFree"><strong>{kg(c.capacity-used)}</strong><span> free</span></div>
    <progress value={used} max={c.capacity} aria-label={c.name+' committed capacity'} className={pct>=85?'warning':''}/>
    <div className="capacity"><span>{kg(balance.stored)} stored · {kg(balance.reserved)} reserved</span><strong className={pct>=85?'nearCapacity':undefined}>{pct>=85?'Near capacity':pct+'%'}</strong></div>
    <p className="chamberRate">{c.dailyRate === undefined ? 'No default rate set' : money(c.dailyRate)+' / kg / day'}</p>
    {onEdit && <button className="secondary chamberEdit" onClick={onEdit}>Edit chamber</button>}
  </article>;
}
