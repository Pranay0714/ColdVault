import Link from 'next/link';
import {Snowflake, Warehouse, Package, ClipboardList} from 'lucide-react';
import FacilityPreview from './facility-preview';
import StorageEstimate from './storage-estimate';
import './landing.css';

export const metadata = {
  title:'ColdVault · Cold Storage Operations',
  description:'Check chamber capacity, manage customer bookings, and report on cold storage from one workspace.',
};

const workflow = [
  {title:'Check the chamber', text:'Compare available kilos and temperature setpoints before assigning inventory.', Icon:Warehouse},
  {title:'Book the space', text:'Record the customer, product, weight, and rate. Capacity updates as bookings are made or released.', Icon:Package},
  {title:'Close the books', text:'Review storage fees and export booking records as a CSV.', Icon:ClipboardList},
];

export default function Landing() {
  return <div className="landing">
    <header className="landingHeader">
      <Link href="/" className="landingBrand"><span><Snowflake size={20} aria-hidden="true"/></span>ColdVault</Link>
      <nav aria-label="Main navigation" className="landingNav">
        <a href="#facility">Facility preview</a>
        <a href="#workflow">Workflow</a>
        <a href="#billing">Billing</a>
      </nav>
      <Link href="/admin" className="landingOutline">Sign in</Link>
    </header>
    <main>
      <section className="landingHero" aria-labelledby="landing-title">
        <div className="heroCopy">
          <p className="landingLabel">Cold storage management</p>
          <h1 id="landing-title">Room for the<br/>next shipment<span>.</span></h1>
          <p className="landingIntro">See what each chamber can hold, keep customer bookings in order, and know what to charge for storage.</p>
          <div className="landingActions">
            <Link href="/register" className="landingPrimary">Create practice account</Link>
            <a href="#facility">Explore the floor</a>
          </div>
        </div>
        <FacilityPreview/>
      </section>
      <section className="landingWorkflow landingReveal" id="workflow" aria-labelledby="workflow-title">
        <div className="workflowHeading"><h2 id="workflow-title">From intake to release</h2><p>One place for the records that move with each shipment.</p></div>
        <div className="workflowGrid">
          {workflow.map(({title,text,Icon})=><article key={title}><Icon size={23} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>
      <section className="landingBand landingReveal" id="capacity" aria-labelledby="capacity-title">
        <div className="bandInner">
          <div className="bandCopy">
            <p className="landingLabel">Chamber planning</p>
            <h2 id="capacity-title">Know what fits before it arrives.</h2>
            <p>Compare available weight and temperature setpoints across chambers. Use that view to assign each delivery and avoid overbooking a room.</p>
            <a href="#facility">Compare sample chambers</a>
          </div>
          <dl className="capacityLedger">
            <div><dt>Before intake</dt><dd>Find a chamber with enough available kilograms.</dd></div>
            <div><dt>When plans change</dt><dd>Edit a booking or move it to another chamber. ColdVault checks capacity before saving.</dd></div>
            <div><dt>After collection</dt><dd>Release the booking to free the space and keep the record for reporting.</dd></div>
          </dl>
        </div>
      </section>
      <section className="landingBilling landingReveal" id="billing" aria-labelledby="billing-title">
        <div className="bandCopy">
          <p className="landingLabel">Storage charges</p>
          <h2 id="billing-title">See how a booking becomes a bill.</h2>
          <p>ColdVault calculates each storage charge from the shipment weight, number of days, and daily rate per kilogram. Use Reports to review charges and export booking records to CSV.</p>
          <p className="estimateNote">Try the example at a fixed rate. The sliders use sample values.</p>
        </div>
        <StorageEstimate/>
      </section>
      <section className="landingFaq landingReveal" aria-labelledby="faq-title">
        <h2 id="faq-title">Common questions</h2>
        <div>
          <details><summary>Can I change a booking after creating it?</summary><p>Yes. Open Bookings and choose Edit to update the customer, product, chamber, weight, duration, or rate.</p></details>
          <details><summary>Are the preview temperatures live?</summary><p>The preview shows sample chamber setpoints. A setpoint is the configured target temperature.</p></details>
          <details><summary>What happens when a booking is released?</summary><p>The occupied space becomes available again. The released booking stays in the records for reporting.</p></details>
        </div>
      </section>
      <section className="landingClosing landingReveal" aria-labelledby="closing-title">
        <h2 id="closing-title">Plan the next intake.</h2>
        <Link href="/register" className="landingPrimary">Create practice account</Link>
      </section>
    </main>
    <footer className="landingFooter"><span>ColdVault</span><Link href="/owner">Owner login</Link></footer>
  </div>;
}
