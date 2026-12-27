import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { count } = useCart()
  return (
    <nav>
      <Link to="/" className="brand">ShopEasy</Link>
      <Link to="/cart">Cart ({count})</Link>
    </nav>
  )
}
