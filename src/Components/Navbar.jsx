import React, { useContext, useState } from 'react';
import basketIcon from '../assets/basket.png';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';
import { StoreContext } from '../Context/Contet'; 

const Navbar = ({setShowLogin, userName, handleLogout}) => { 
    
    const [menu, setMenu] = useState("home");
    const { getTotalCartAmount } = useContext(StoreContext);
    const navigate = useNavigate();
 
    const isUserLoggedIn = userName !== null;
    
    const handleLogoutClick = () => {
        handleLogout();
        navigate('/');
    };

    return (
        
        <div className='navbar'>
            <img src="/src/assets/log.png" alt="" className="logo1"></img><p className="logo">HungryHub</p>
            
            <ul className="navbar-menu">
                <Link to='/' onClick={() => setMenu("home")} className={menu === "home" ? "active" : ""}>Home</Link>
                <a href="#menu" onClick={() => setMenu("menu")} className={menu === "menu" ? "active" : ""}>Menu</a>
                <a href="#footer" onClick={() => setMenu("contact")} className={menu === "contact" ? "active" : ""}>Contact Us</a>
            </ul>
            <div className="navbar-right">
            
                <div className="navbar-search">
                    <Link to='/cart'><img src={basketIcon} alt="Basket" className='basket' /></Link>
                    <div className={getTotalCartAmount()===0?"":"dot"}></div>
                </div>
                
                {isUserLoggedIn ? (
                    <div className='navbar-logged-in-controls'>
                        <span className='username-display'>Welcome, {userName}</span>
                        <Link to="/profile" className='profile-link-btn'>
                            Profile
                        </Link>
                        <button onClick={handleLogoutClick} className="logout-btn">
                            Logout
                        </button>
                    </div>
                ) : (
                    <button onClick={()=>setShowLogin(true)}>
                        Sign In
                    </button>
                )}
            </div>
        </div>
    );
};

export default Navbar;
