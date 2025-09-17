import { useState } from 'react'

export default function AddItem() {
  const [items, setItems] = useState([])
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [quantity, setQuantity] = useState(1)

  function handleAdd(e) {
    e.preventDefault()
    if (!name.trim()) return
    setItems(prev => [...prev, { id: Date.now(), name, description, quantity }])
    setName('')
    setDescription('')
    setQuantity(1)
  }

  return (
    <div>
      <h2>Add Inventory Item</h2>
      <form onSubmit={handleAdd} style={{display:'grid',gap:'8px',maxWidth:'480px'}}>
        <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <input placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} />
        <input type="number" min="1" placeholder="Quantity" value={quantity} onChange={e=>setQuantity(Number(e.target.value))} />
        <button type="submit">Add</button>
      </form>
      <ul style={{marginTop:'12px'}}>
        {items.map(it => (
          <li key={it.id}>{it.name} — {it.description} (x{it.quantity})</li>
        ))}
      </ul>
    </div>
  )
}


