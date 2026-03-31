import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Home() {
  return (
    <div className="container">
      <section className="hero">
        <h1>Llevá tu setup al siguiente nivel</h1>
        <p>
          En Pixel Gear encontrá notebooks, periféricos y accesorios pensados
          para mejorar tu experiencia de estudio, trabajo y gaming.
        </p>
      </section>

      <section>
        <h2 className="section-title">Bienvenido a Pixel Gear</h2>
        <p style={{ color: "#d7d7dc", marginBottom: "25px", maxWidth: "800px" }}>
          Somos una tienda orientada a tecnología y accesorios seleccionados para
          quienes buscan rendimiento, comodidad y estilo en un mismo lugar.
        </p>
      </section>

      <h2 className="section-title">Productos disponibles</h2>

      <div className="grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="footer">
        <p>Pixel Gear | Ecommerce de tecnología desarrollado en React</p>
      </div>
    </div>
  );
}

export default Home;