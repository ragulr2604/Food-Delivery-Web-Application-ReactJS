// src/Pages/Profile/Profile.jsx (New File)
import './Profile.css';

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
// import './Profile.css'; // You'd create a CSS file here

const Profile = ({ userData, onUpdate, setToastMessage }) => {
    const navigate = useNavigate();
    
    // State to hold editable form data
    const [formData, setFormData] = useState(userData || {});

    // Redirect if not logged in
    useEffect(() => {
        if (!userData) {
            setToastMessage("Please log in to view your profile.");
            navigate('/');
        } else {
            setFormData(userData);
        }
    }, [userData, navigate, setToastMessage]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Pass the updated form data (excluding password for security, but we'll include it for simplicity here)
        onUpdate(formData); 
    };

    if (!userData) {
        return <div className="profile-page">Redirecting to home...</div>;
    }

    return (
        <div className="profile-page">
            <h2>Your Profile Details</h2>
            <form className="profile-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Name:</label>
                    <input type="text" name="name" value={formData.name || ''} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Email:</label>
                    <input type="email" value={formData.email || ''} disabled /> {/* Email often can't be edited */}
                </div>
                <div className="form-group">
                    <label>Address:</label>
                    <input type="text" name="address" value={formData.address || ''} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Pincode:</label>
                    <input type="text" name="pincode" value={formData.pincode || ''} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Phone:</label>
                    <input type="text" name="phone" value={formData.phone || ''} onChange={handleChange} required />
                </div>
                
                {/* Note: Password change logic would be more complex and require a separate form in a real app */}
                
                <button type="submit">Update Profile</button>
            </form>
        </div>
    );
};

export default Profile;