import { Link, Routes, Route, useParams } from 'react-router-dom'

function Menu() {
  const items = [
    { id: 1, name: 'Espresso', price: 60 },
    { id: 2, name: 'Cappuccino', price: 90 },
    { id: 3, name: 'Paneer Sandwich', price: 120 },
  ]
  return (
    <div>
      <h3>Menu</h3>
      <ul>
        {items.map(i => (
          <li key={i.id}><Link to={`item/${i.id}`}>{i.name} - ₹{i.price}</Link></li>
        ))}
      </ul>
    </div>
  )
}

function ItemDetail() {
  const { id } = useParams()
  return <div>Item #{id} added to your interest list.</div>
}

export default function Shop() {
  return (
    <div>
      <h2>Mini Shop</h2>
      <nav style={{display:'flex',gap:'12px'}}>
        <Link to=".">Menu</Link>
        <Link to="cart">Cart</Link>
      </nav>
      <Routes>
        <Route index element={<Menu />} />
        <Route path="item/:id" element={<ItemDetail />} />
        <Route path="cart" element={<div>Your cart is empty.</div>} />
      </Routes>
    </div>
  )
}


