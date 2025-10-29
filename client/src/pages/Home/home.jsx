import React from 'react'
import {Link} from "react-router-dom"

function Home() {
  return (
    <section>Home

        <Link to="/dashboard">Dashboard</Link>
    </section>
  )
}

export default Home