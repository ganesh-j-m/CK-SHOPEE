import React, { useState } from 'react'
import './Navbar.css'
import logo from '../logo.png'
import cart from '../cart_icon.png'
import { Link } from 'react-router-dom'


const Navbar = () => {

  const [menu, setMenu] = useState("shop")

  return (
    <div className='navbar'>
      <div className="nav-logo">
        <img src={logo} alt="" />
        <p>SHOPPER</p>
      </div>

      <ul className='nav-menu' >
        <li onClick={() => { setMenu("Shop") }}> <Link style={{textDecoration: 'none'}} to='/'>Shop</Link> {menu === "shop" ? <hr /> : <></>}</li>
        <li onClick={() => { setMenu("Mens") }}><Link style={{textDecoration: 'none'}} to='/mens'>Mens</Link> {menu === "mens" ? <hr /> : <></>} </li>
        <li onClick={() => { setMenu("Womens") }}><Link style={{textDecoration: 'none'}} to='/womens'>Womens</Link> {menu === "womens" ? <hr /> : <></>} </li>
        <li onClick={() => { setMenu("kids") }}><Link style={{textDecoration: 'none'}} to='/kids'>Kids</Link>{menu === "kids" ? <hr /> : <></>} </li>
      </ul>

      <div className="nav-login-cart">
        <Link to='/login'><button>login</button></Link>
       <Link to='/cart'><img src={cart} alt="" /></Link>
        <div className="nav-cart-count">0</div>
      </div>

    </div>
  )
}

export default Navbar
