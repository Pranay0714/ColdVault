'use client';
import {useEffect,useState} from 'react';
import {Snowflake} from 'lucide-react';
import AccountForm from '../account-form';

export default function OwnerDashboard() {
  const [state,setState] = useState('loading');
  const [admins,setAdmins] = useState([]);
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState('');

  async function load() {
    const response = await fetch('/api/owner/admins');
    if (response.status===401 || response.status===403) {
      setState('signin');
      return;
    }
    if (!response.ok) throw Error('Could not load admin accounts.');
    setAdmins(await response.json());
    setState('ready');
  }

  useEffect(()=>{
    load().catch(error=>{setError(error.message);setState('error');});
  },[]);

  async function change(admin) {
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/owner/admins',{
        method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:admin.id,enabled:!admin.enabled}),
      });
      if (response.status===401 || response.status===403) return setState('signin');
      if (!response.ok) throw Error((await response.json()).error);
      await load();
    } catch(error) {
      setError(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    setBusy(true);
    setError('');
    try {
      if (!(await fetch('/api/auth/logout',{method:'POST'})).ok) throw Error('Could not sign out.');
      window.location.assign('/');
    } catch(error) {
      setError(error.message);
      setBusy(false);
    }
  }

  if (state==='signin') return <AccountForm mode="owner"/>;
  return <div className="shell">
    <header className="top ownerTop">
      <a className="brand" href="/"><span className="brandIcon"><Snowflake size={21} aria-hidden="true"/></span>ColdVault</a>
      <div className="account"><span className="tag">Owner</span>{state==='ready'&&<button className="secondary" onClick={logout} disabled={busy}>Sign out</button>}</div>
    </header>
    <main className="content">
      <div className="heading"><div><h1>Owner dashboard</h1><p>Manage access to registered practice accounts.</p></div></div>
      {error && <p className="notice" role="alert">{error}</p>}
      {state==='loading' && <p role="status">Loading accounts…</p>}
      {state==='error' && <button className="secondary" onClick={()=>window.location.reload()}>Try again</button>}
      {state==='ready' && <section className="panel">
        <div className="sectionHead"><h2>Registered admins</h2><span>{admins.filter(admin=>admin.enabled).length} active</span></div>
        {admins.length ? <div className="tableWrap"><table>
          <thead><tr><th>Email</th><th>Registered</th><th>Access</th><th>Action</th></tr></thead>
          <tbody>{admins.map(admin=><tr key={admin.id}>
            <td>{admin.email}</td><td>{new Date(admin.created_at).toLocaleDateString()}</td>
            <td>{admin.enabled?'Active':'Disabled'}</td>
            <td><button className="secondary" onClick={()=>change(admin)} disabled={busy}>{admin.enabled?'Disable access':'Enable access'}</button></td>
          </tr>)}</tbody>
        </table></div> : <p className="empty">No one has registered yet.</p>}
      </section>}
    </main>
  </div>;
}
