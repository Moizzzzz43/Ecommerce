import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { cart, changeQty, removeItem, clearCart, total } = useCart()
  const [form, setForm] = useState({ name: '', email: '', address: '' })
  const [placed, setPlaced] = useState('')

  const handleChange = ({ target: { name, value } }) => setForm({ ...form, [name]: value })

  const handleSubmit = e => {
    e.preventDefault()
    setPlaced(form.name)
    clearCart()
  }

  if (cart.length === 0) {
    return placed
      ? <p>Thank you, {placed}. Your demo order has been placed.</p>
      : <p>Your cart is empty. <Link to="/">Browse products</Link></p>
  }

  return (
    <>
      <h1>Your Cart</h1>
      {cart.map(({ id, title, price, qty, thumbnail }) => (
        <div className="row" key={id}>
          <img src={thumbnail} alt={title} />
          <span>{title}</span>
          <div>
            <button onClick={() => changeQty(id, -1)}>-</button>
            <b> {qty} </b>
            <button onClick={() => changeQty(id, 1)}>+</button>
          </div>
          <span>${(price * qty).toFixed(2)}</span>
          <button onClick={() => removeItem(id)}>Remove</button>
        </div>
      ))}
      <h2>Total: ${total.toFixed(2)}</h2>
      <form className="checkout" onSubmit={handleSubmit}>
        <input name="name" placeholder="Full name" value={form.name} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input name="address" placeholder="Address" value={form.address} onChange={handleChange} required />
        <button type="submit">Place order</button>
      </form>
    </>
  )
}
