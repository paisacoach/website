import { Mail, ShieldCheck, Smartphone, Trash2 } from 'lucide-react'
import { business } from '../config/site'
import { PageShell, Pending } from '../site/Shell'

/** Google Play requires a web page where people can ask to delete their account and data. */
export function DeleteAccountPage() {
  return <PageShell>
    <article className="legal">
      <p className="eyebrow">YOUR DATA</p>
      <h1>Delete your Paisa Coach account</h1>
      <p className="legal-meta">Paisa Coach is provided by <Pending value={business.legalName} what="Business name" />.</p>

      <div className="info-card"><Smartphone size={22} />
        <div>
          <h2>Fastest: in the app</h2>
          <ol>
            <li>Open Paisa Coach and sign in.</li>
            <li>Open the menu → <strong>Privacy &amp; Security</strong> → <strong>Delete my account</strong>.</li>
            <li>Confirm. You're signed out on every device.</li>
          </ol>
          <p className="muted">Tip: on the same screen, tap <strong>Download my data</strong> first if you want a copy.</p>
        </div>
      </div>

      <div className="info-card"><Mail size={22} />
        <div>
          <h2>No longer have the app?</h2>
          <p>Email <a href={`mailto:${business.supportEmail}?subject=Delete%20my%20Paisa%20Coach%20account`}>{business.supportEmail}</a> from
            the email address of your account, with the subject “Delete my Paisa Coach account”. We reply within 48 hours to confirm it's you,
            then delete the account.</p>
        </div>
      </div>

      <div className="info-card"><Trash2 size={22} />
        <div>
          <h2>What happens</h2>
          <ul>
            <li>Your account is scheduled for deletion and you're signed out on every device.</li>
            <li>You have <strong>30 days</strong> to change your mind (sign in and tap “Keep my account”).</li>
            <li>After that we permanently erase your income, expenses, loans and cards, payments, goals, plans, transactions, documents and coach chats.</li>
            <li>A paid plan stops renewing, so you're not charged again.</li>
            <li>We keep a minimal security log (no amounts, lender names or chat text) for up to 1 year, as Indian rules require. Encrypted backups are overwritten within 30 days.</li>
          </ul>
        </div>
      </div>

      <p>Questions? See the <a href="/privacy/">Privacy Policy</a> or <a href="/contact/">contact us</a>.</p>
    </article>
  </PageShell>
}

/** Contact and the grievance officer (DPDP Act 2023; also asked for by Razorpay). */
export function ContactPage() {
  return <PageShell>
    <article className="legal">
      <p className="eyebrow">CONTACT</p>
      <h1>Contact &amp; grievance</h1>
      <p className="legal-meta">We usually reply within 2 working days.</p>

      <div className="info-card"><Mail size={22} />
        <div>
          <h2>Support</h2>
          <p>Questions about the app, your plan or a payment: <a href={`mailto:${business.supportEmail}`}>{business.supportEmail}</a>.</p>
          <p className="muted">Paying for Plus / Pro? Refunds and cancelling are explained in the <a href="/refund/">Refund &amp; Cancellation Policy</a>.</p>
        </div>
      </div>

      <div className="info-card"><ShieldCheck size={22} />
        <div>
          <h2>Grievance officer</h2>
          <p>For privacy complaints or requests about your personal data (Digital Personal Data Protection Act, 2023):</p>
          <ul>
            <li><strong>Name:</strong> <Pending value={business.grievanceName} what="Name" /></li>
            <li><strong>Email:</strong> {business.grievanceEmail ? <a href={`mailto:${business.grievanceEmail}`}>{business.grievanceEmail}</a> : <Pending value={null} what="Email" />}</li>
          </ul>
          <p className="muted">We acknowledge within 48 hours and resolve within 30 days. If you're not satisfied, you can approach the Data Protection Board of India.</p>
        </div>
      </div>

      <div className="info-card"><Smartphone size={22} />
        <div>
          <h2>Business details</h2>
          <ul>
            <li><strong>Business name:</strong> <Pending value={business.legalName} what="Business name" /></li>
            <li><strong>Address:</strong> <Pending value={business.address} what="Address" /></li>
          </ul>
        </div>
      </div>
    </article>
  </PageShell>
}
