import { Link } from "react-router-dom";
import { CONTACT, LINE_CONTACT_URL, ORDER_STEPS, RATES, LINE_ADD_NUMBER } from "../config";

export default function PrintingService() {
  return (
    <div className="stack">
      <section className="hero card">
        <h1>Printing Service</h1>
        <p className="muted">
          We mainly print <strong>PLA</strong>. Send your file, and we’ll estimate the price and timeline.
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
        <h2>How to send files for us to print</h2>
        <ol className="muted">
          <li>Upload your STL/3MF to Google Drive or Dropbox</li>
          <li>Set share access so “Anyone with the link can view”</li>
          <li>Send us the link via LINE or email, plus print details (material/color/quantity)</li>
        </ol>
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
      <section className="card" id="rates">
        <h2>Our rates</h2>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Material</th>
                <th>Rate</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>PLA (main material)</td>
                <td>฿{RATES.plaThbPerMinute} / minute</td>
                <td>Final price depends on total print time. We’ll estimate after seeing the file.</td>
              </tr>
              <tr>
                <td>Other filament materials</td>
                <td>Ask for rates</td>
                <td>
                  We mainly print PLA, but you can request other materials. Contact us and we’ll tell you the rate.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="muted" style={{ marginTop: 10 }}>
          Contact via{" "}
          <a href={LINE_CONTACT_URL} target="_blank" rel="noreferrer">
            LINE
          </a>{" "}
          or{" "}
          <a href={`mailto:${CONTACT.email}`}>
            email
          </a>
          .
        </p>
      </section>
    </div>
  );
}
