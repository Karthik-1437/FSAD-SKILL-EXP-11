import React, { useState } from 'react'
import LocalUserList from './LocalUserList'
import UserList from './UserList'
import FakePostList from './FakePostList'

export default function Dashboard(){
  const [view, setView] = useState('home')

  return (
    <div>
      <div className="header">
        <h1>React API Integration - Skill 11</h1>
        <div className="nav">
          <button className="button" onClick={() => setView('local')}>Local Users</button>
          <button className="button" onClick={() => setView('users')}>Users API</button>
          <button className="button" onClick={() => setView('posts')}>Fake API Posts</button>
        </div>
      </div>

      <div className="card">
        {view === 'home' && (
          <div>
            <p>Click one of the links above to load a component.</p>
          </div>
        )}
        {view === 'local' && <LocalUserList />}
        {view === 'users' && <UserList />}
        {view === 'posts' && <FakePostList />}
      </div>
    </div>
  )
}
