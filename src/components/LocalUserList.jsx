import React, { useEffect, useState } from 'react'

export default function LocalUserList(){
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    fetch('/users.json')
      .then(res => {
        if(!res.ok) throw new Error('Failed to load local users')
        return res.json()
      })
      .then(data => setUsers(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <h2>Local Users</h2>
      {loading && <div className="loading">Loading local users...</div>}
      {error && <div className="error">{error}</div>}
      <div className="list">
        {users.map(u => (
          <div className="item" key={u.id}>
            <strong>{u.name}</strong>
            <div className="muted">{u.email} • {u.phone}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
