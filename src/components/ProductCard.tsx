import { Product } from "../config";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="product-card">
      <img className="product-image" src={product.imageSrc} alt={product.name} />
      <div className="product-body">
        <div className="product-name">{product.name}</div>
        <div className="product-price">{product.price}</div>
        <ul className="product-specs">
          {product.specs.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
