import { useState } from 'react'

export default function Calculator() {
  const [qty, setQty] = useState(1)
  const [price, setPrice] = useState(50)
  const [gstPct, setGstPct] = useState(5)

  const subtotal = qty * price
  const tax = (subtotal * gstPct) / 100
  const total = subtotal + tax

  return (
    <div>
      <h2>Order Price Calculator</h2>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3, minmax(140px, 1fr))',gap:'12px'}}>
        <label>Qty
          <input type="number" min="0" value={qty} onChange={e=>setQty(Number(e.target.value))} />
        </label>
        <label>Price
          <input type="number" min="0" value={price} onChange={e=>setPrice(Number(e.target.value))} />
        </label>
        <label>GST %
          <input type="number" min="0" value={gstPct} onChange={e=>setGstPct(Number(e.target.value))} />
        </label>
      </div>
      <div style={{marginTop:'16px'}}>
        <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
        <p>Tax: ₹{tax.toFixed(2)}</p>
        <h3>Total: ₹{total.toFixed(2)}</h3>
      </div>
    </div>
  )
}


