import { useState } from 'react'

export default function Counter() {
  const [step, setStep] = useState(1)
  const [value, setValue] = useState(0)
  return (
    <div>
      <h2>Counter</h2>
      <label>Step
        <input type="number" value={step} onChange={e=>setStep(Number(e.target.value))} />
      </label>
      <div style={{marginTop:'12px',display:'flex',gap:'8px',alignItems:'center'}}>
        <button onClick={() => setValue(v => v - step)}>-</button>
        <span>{value}</span>
        <button onClick={() => setValue(v => v + step)}>+</button>
      </div>
    </div>
  )
}


