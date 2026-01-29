import { CONTACT, LINE_ADD_NUMBER, LINE_CONTACT_URL, ORDER_STEPS } from "../config";

export default function Order() {
  return (
    <div className="stack">
      <section className="card">
        <h1>How to Order</h1>
        <p className="muted">
          We currently take orders via LINE or email. Follow the steps below and we’ll handle the rest.
        </p>
      </section>

      <section className="card">
        <h2>Steps</h2>
        <ol className="muted">
          {ORDER_STEPS.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </section>

      <section className="card">
        <h2>Send us your file</h2>
        <ul className="muted">
          <li>Upload your STL/3MF to Google Drive or Dropbox.</li>
          <li>Set share access so “Anyone with the link can view”.</li>
          <li>Send the link + quantity + any notes (size/strength/finish) via LINE or email.</li>
        </ul>
      </section>

      <section className="card">
        <h2>Contact</h2>
        <div className="muted">
          <div>
            <strong>Email:</strong>{" "}
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </div>
          <div>
            <strong>Phone:</strong>{" "}
            <a href={`tel:${CONTACT.phoneRaw}`}>{CONTACT.phoneDisplay}</a>
          </div>
          <div>
            <strong>LINE add number:</strong> {LINE_ADD_NUMBER}
          </div>
        </div>

        <div className="cta-row" style={{ marginTop: 12 }}>
          <a className="btn" href={LINE_CONTACT_URL} target="_blank" rel="noreferrer">
            Contact via LINE
          </a>
          <a className="btn secondary" href={`mailto:${CONTACT.email}`}>
            Contact via Email
          </a>
        </div>
      </section>
    </div>
  );
}
