import ProductCard from "../components/ProductCard";
import { CONTACT, LINE_CONTACT_URL, PRODUCTS } from "../config";

export default function Products() {
  return (
    <div className="stack">
      <section className="card">
        <h1>Our Products</h1>
        <p className="muted">
          To buy, contact us via LINE or email.
        </p>

        <div className="cta-row">
          <a className="btn" href={LINE_CONTACT_URL} target="_blank" rel="noreferrer">
            Text us on LINE
          </a>
          <a className="btn secondary" href={`mailto:${CONTACT.email}`}>
            Email us
          </a>
        </div>
      </section>

      <section className="products-grid">
        {PRODUCTS.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </section>

      <section className="card">
        <h2>How to buy</h2>
        <ul className="muted">
          <li>Message us the product name and quantity.</li>
          <li>We confirm available colors and delivery/pickup.</li>
        </ul>
      </section>
    </div>
  );
}
