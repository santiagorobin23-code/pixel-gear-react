import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Products() {
  return (
    <div className="container">
      <section className="hero">
        <h1>Catálogo de productos</h1>
        <p>
          Explorá nuestra selección completa de notebooks, periféricos y
          accesorios disponibles en Pixel Gear.
        </p>
      </section>

      <h2 className="section-title">Catálogo</h2>

      <div className="grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="footer">
        <p>Pixel Gear | Tecnología, rendimiento y estilo</p>
      </div>
    </div>
  );
}

export default Products;