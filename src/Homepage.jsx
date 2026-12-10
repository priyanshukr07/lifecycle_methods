import React, { useState } from 'react'

const Homepage = () => {
    const [login,setLogin] = useState(false)
                                    //default value
  return (
    <div>
        <button onClick={()=> setLogin(true)}>Login</button>
        <button onClick={()=> setLogin(false)}>Logout</button>
        {login ? <Profile/> : <Login/>}

    </div>
  )
}

export default Homepage