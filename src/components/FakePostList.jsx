import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function FakePostList(){
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState('all')

  const apiUrl = 'https://dummyjson.com/posts'

  const load = () => {
    setLoading(true)
    setError(null)
    axios.get(apiUrl)
      .then(res => {
        setPosts(res.data.posts || [])
      })
      .catch(err => setError(err.message || 'Error fetching posts'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const filtered = filter === 'all' ? posts : posts.filter(p => String(p.userId) === String(filter))

  const uniqueUserIds = Array.from(new Set(posts.map(p => p.userId))).sort((a,b)=>a-b)

  return (
    <div>
      <h2>Fake API Posts (dummyjson.com)</h2>
      <div className="controls">
        <select className="select" value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="all">All users</option>
          {uniqueUserIds.map(id => (
            <option key={id} value={id}>User {id}</option>
          ))}
        </select>
        <button className="button" onClick={load}>Refresh</button>
      </div>

      {loading && <div className="loading">Loading posts...</div>}
      {error && <div className="error">{error}</div>}

      <div className="list">
        {filtered.map(p => (
          <div className="item" key={p.id}>
            <strong>{p.title}</strong>
            <div className="muted">by User {p.userId}</div>
            <p>{p.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
