import { CONTACT, LINE_ADD_NUMBER, LINE_CONTACT_URL, FILAMENTS } from "../config";

// Auto-import every image in src/assets/examples (jpg/png/webp/etc.)
const exampleImageModules = import.meta.glob("../assets/examples/*.{png,jpg,jpeg,webp,gif,svg}", {
  eager: true,
  import: "default"
}) as Record<string, string>;

const EXAMPLE_IMAGES = Object.entries(exampleImageModules)
  .sort(([a], [b]) => a.localeCompare(b)) // stable order by filename
  .map(([, src], idx) => ({ src, alt: `example print ${idx + 1}` }));

export default function AboutContact() {
  return (
    <div className="stack">
      <section className="card">
        <h1>contact & about us</h1>
        <p className="muted">
          we offer 3d printing services — mainly <span className="no-lowercase">PLA</span>. contact us on{" "}
          <span className="no-lowercase">LINE</span> or email to get a quote and timeline.
        </p>

        <div className="cta-row">
          <a className="btn no-lowercase" href={LINE_CONTACT_URL} target="_blank" rel="noreferrer">
            contact via line
          </a>
          <a className="btn secondary" href={`mailto:${CONTACT.email}`}>
            contact via email
          </a>
        </div>
      </section>

      <section className="card">
        <h2>example prints</h2>

        {EXAMPLE_IMAGES.length === 0 ? (
          <p className="muted">
            no images found. add images to <code className="no-lowercase">src/assets/examples/</code>.
          </p>
        ) : (
          <div className="prints-grid">
            {EXAMPLE_IMAGES.map((img) => (
              <div className="print-tile" key={img.src}>
                <img src={img.src} alt={img.alt} />
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="card">
        <h2>contact info</h2>
        <div className="muted">
          <div>
            <strong>email:</strong> <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </div>
          <div>
            <strong>phone:</strong>{" "}
            <a className="no-lowercase" href={`tel:${CONTACT.phoneRaw}`}>{CONTACT.phoneDisplay}</a>
          </div>
          <div>
            <strong>line add number:</strong> <span className="no-lowercase">{LINE_ADD_NUMBER}</span>
          </div>
        </div>
      </section>

      <section className="card">
        <h2>colors and filaments we can print</h2>
        <p className="muted">
          we mainly print <span className="no-lowercase">PLA</span>. if you want other materials, contact us to ask for
          rates.
        </p>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>material</th>
                <th>colors</th>
              </tr>
            </thead>
            <tbody>
              {FILAMENTS.map((f) => (
                <tr key={f.material}>
                  <td>{f.material}</td>
                  <td className="muted">{f.colors.join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
