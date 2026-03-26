import React, { useEffect, useState } from 'react'

export default function UserList(){
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => {
        if(!res.ok) throw new Error('Failed to fetch users from API')
        return res.json()
      })
      .then(data => setUsers(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <h2>Users API</h2>
      {loading && <div className="loading">Loading users...</div>}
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
