import React from 'react'
import './Header.css'


const Header = () => {
  return (
    <div className='header'>
        <div className="header-compo">
            <h2>Order Your Favourites here!</h2>
            <p style={{color:'white'}}>Order your favorite foods from the comfort of your home with just a few clicks! From cheesy pizzas to spicy biryanis, we deliver fresh, delicious meals straight to your doorstep. Fast, easy, and convenient—satisfy your cravings today!</p>
            <button onClick={()=>{}}>View Menu</button>
        </div>
      
    </div>
  )
}

export default Header
