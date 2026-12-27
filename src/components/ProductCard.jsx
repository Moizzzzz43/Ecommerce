import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const { id, title, price, thumbnail, rating } = product

  return (
    <article className="card">
      <Link to={`/product/${id}`}>
        <img src={thumbnail} alt={title} />
        <h3>{title}</h3>
      </Link>
      <p>${price} · ★ {rating}</p>
      <button onClick={() => addToCart(product)}>Add to cart</button>
    </article>
  )
}
