import { useState } from 'react'

export default function Profile() {
  const [form, setForm] = useState({ username: '', password: '' })
  const [user, setUser] = useState(null)

  function handleSubmit(e) {
    e.preventDefault()
    if (form.username.trim() && form.password.trim()) {
      setUser({
        name: 'Kongu Student',
        address: 'Perundurai, Erode',
        age: 20,
        email: 'student@kongu.edu',
      })
    }
  }

  if (user) {
    return (
      <div>
        <h2>Welcome, {user.name}</h2>
        <p><strong>Address:</strong> {user.address}</p>
        <p><strong>Age:</strong> {user.age}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <button onClick={() => setUser(null)}>Logout</button>
      </div>
    )
  }

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit} style={{display:'grid',gap:'10px',maxWidth:'320px'}}>
        <input
          placeholder="Username"
          value={form.username}
          onChange={e=>setForm({...form, username: e.target.value})}
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={e=>setForm({...form, password: e.target.value})}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  )
}


