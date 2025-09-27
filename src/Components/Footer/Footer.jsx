import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <div className='footer' id="footer">
        <div className="footer-content">
            <div className='footer-content-left'>
               <p className="logo">HungryHub</p>
               <p>Welcome to HungryHub, your ultimate destination for fresh, delicious, and fast food delivery!
                 Our mission is simple – to bring your favorite meals right to your doorstep, hot and ready to enjoy.</p>
               <div className="footer-social-icons">
                <img src="src\assets\facebook_icon.png" alt="" />
                <img src="src\assets\twitter_icon.png" alt="" />
                <img src="src\assets\linkedin_icon.png" alt="" />
               </div>
            </div>
            <div className='footer-content-center'>
                <h2>COMPANY</h2>
                <ul>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Delivery</li>
                    <li>Privacy Policy</li>
                </ul>

            </div>
            <div className='footer-content-right'>
                <h2>GET IN TOUCH</h2>
                <ul>
        
                    <li>contact@hungryhub.com</li>
                </ul>

            </div>
        </div>
    <br></br>
    <p className="footer-copyright">Copyright 2025 @ HungryHub.com</p>
    </div>
  )
}

export default Footer
