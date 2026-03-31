import { useParams } from "react-router-dom";
import products from "../data/products";

function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return <h2>Producto no encontrado</h2>;
  }

  return (
    <div className="container">
      <section className="hero">
        <h1>Detalle del producto</h1>
        <p>
          Conocé la información más importante de este producto disponible en
          Pixel Gear.
        </p>
      </section>

      <div className="detail-card">
        <img src={product.imagen} alt={product.nombre} />
        <h2>{product.nombre}</h2>
        <p><strong>Precio:</strong> ${product.precio}</p>
        <p><strong>Stock:</strong> {product.stock}</p>
        <p><strong>Código:</strong> {product.codigo}</p>
        <p><strong>Descripción:</strong> {product.descripcion}</p>
      </div>

      <div className="footer">
        <p>Pixel Gear | Detalle de producto</p>
      </div>
    </div>
  );
}

export default ProductDetail;