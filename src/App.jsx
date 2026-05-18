import React, { useEffect, useState } from 'react'
import axios from "axios"
import "./App.css"

function App() {
    const [users, setUsers] = useState([])
    const [search, setSearch] = useState("")
    const [visibleUsers, setVisibleUsers] = useState(5)
    const [favorite, setFavorite] = useState([])
    useEffect(() => {
        axios.get("https://randomuser.me/api/?results=50").then((res) => {
            setUsers(res.data.results)
        })
    }, [])
    const filterUsers = users.filter((user) => 
      user.name.first.toLowerCase().includes(search.toLowerCase())
    )
    function loadMoreUsers() {
      setVisibleUsers(visibleUsers + 5)
    }
    function addFavorite(user) {
      const alreadyFavorite = favorite.some((fav) => 
        fav.email === user.email
      )
      if(!alreadyFavorite) {
        setFavorite([...favorite, user])
      }
    }
  return (
    <div className="main">
      <div className="input">
        <h2>Search User</h2>
        <input type="text" placeholder='Search User' value={search} onChange={(e) => setSearch(e.target.value)} className='search-input' />
      </div>
    <div className='container'>
      
        {
          filterUsers.slice(0, visibleUsers).map((user, index) => {
            const isFavorite = favorite.some((fav) =>
              fav.email === user.email
          )
          return (
            <div key={index} className='card'>
                <img src={user.picture.medium} className='image' alt="" />
                <h2 className='name'>{user.name.first}</h2>
                <p className='email'>{user.email}</p>
                <h3 className='phone'>{user.phone}</h3>
                <button onClick={() => addFavorite(user)} className='fav-btn'>
                  {
                    isFavorite ? "Favorited" : "Add Favorited"
                  }
                </button>
                </div>
          )
          })
          }
    </div>

    <div className="btn">
          <button onClick={loadMoreUsers} className='load-btn'>Load More</button>
    </div>
  </div>
  )
}

export default App