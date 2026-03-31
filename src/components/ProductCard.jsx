import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="card">
      <img src={product.imagen} alt={product.nombre} />
      <h3>{product.nombre}</h3>
      <p>Precio: ${product.precio}</p>
      <p>Stock: {product.stock}</p>
      <Link to={`/producto/${product.id}`} className="btn">
        Ver detalle
      </Link>
    </div>
  );
}

export default ProductCard;
