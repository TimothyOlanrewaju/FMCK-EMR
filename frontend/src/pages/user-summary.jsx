import React, { useState, useEffect } from 'react';

function UserSummary(props) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      const response = await fetch('https://api.example.com/users/' + props.userId)
      const data = await response.json()
      setUser(data)
      setLoading(false)
    }

    fetchData()
  }, []) 

  function handleClick() {
    alert('User: ' + user.name) 
  }

  return (
    <div>
      <h1>User Info</h1>
      {loading ? <p>Loading...</p> : <p>{user.name}</p>}
      <button onClick={handleClick}>Show User</button>
    </div>
  )
}

export default UserSummary
