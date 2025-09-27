import React, { useState } from "react";
import "./Login.css";

// MOCK USER DATA: Start with a default user. 
// In a real application, this would be a database lookup against all users.
// We keep this object constant so we know the default user.
const INITIAL_MOCK_USER = {
  email: "test@quickbite.com",
  password: "password123",
  name: "GuestUser",
  address: "123 Mock Street",
  pincode: "90210",
  phone: "5555551234" // Phone must be unique
};

// Component accepts necessary props for control and communication
const Login = ({ setShowLogin, onLoginSuccess, setToastMessage }) => {
  // Use a piece of state to hold the currently active/registered mock user.
  // This user will be the one used for future login attempts and uniqueness checks.
  const [mockUser, setMockUser] = useState(INITIAL_MOCK_USER);

  const [currState, setCurrState] = useState("Login");
  
  // State to hold form data, now including address, pincode, and phone
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    pincode: "",
    phone: ""
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData(prevData => ({...prevData, [name]: value}));
  }

  const handleSubmit = (event) => {
    event.preventDefault(); 

    // --- LOGIC FOR SIGN UP (Create Account) ---
    if (currState === "Sign Up") {
        
        // 1. Basic Field Validation
        if (data.name.length < 3 || data.password.length < 6) {
             setToastMessage("Sign Up failed: Name must be 3+ chars, Password 6+ chars.");
             return;
        }

        // 2. UNIQUENESS VALIDATION 
        // We only have one mock user, so we check against them.
        if (data.email === mockUser.email) {
            setToastMessage("Registration failed: Email already exists. Please login.");
            return;
        }
        
        if (data.phone === mockUser.phone) {
            setToastMessage("Registration failed: Mobile number already exists. Please login.");
            return;
        }
        
        // 3. Registration Success
        const newUser = {
            name: data.name,
            email: data.email,
            password: data.password,
            address: data.address,
            pincode: data.pincode,
            phone: data.phone
        };
        
        // 🌟 CRITICAL FIX: Save the new user details in the mockUser state.
        // This ensures subsequent login attempts use the *new* credentials.
        setMockUser(newUser); 
        
        // Pass the complete user object up to App.jsx and log them in immediately
        onLoginSuccess(newUser); 
        setToastMessage(`Welcome, ${data.name}! Your account is created and you are logged in.`);
        
        setShowLogin(false);
        
    // --- LOGIC FOR LOGIN ---
    } else if (currState === "Login") {
        
        // 🌟 CRITICAL FIX: Use the data from the form (data.email/password) 
        // to check against the currently registered mock user (mockUser).
        if (data.email === mockUser.email && data.password === mockUser.password) {
            
            // Success: Pass the complete user object up to App.jsx
            onLoginSuccess(mockUser);
            setToastMessage(`Welcome back, ${mockUser.name}!`);
            setShowLogin(false);
            
        } else {
            // Failure
            setToastMessage(`Login failed: Invalid email or password.`);
        }
    }
  }

  return (
    <div className="login">
      <form className="login-container" onSubmit={handleSubmit}>
        <div className="login-title">
          <h2>{currState}</h2>
          <img
            onClick={() => setShowLogin(false)}
            src="src/assets/cross_icon.png"
            alt="Close"
          />
        </div>
        <div className="login-form">
          {currState === "Sign Up" && (
            <>
              {/* Form fields for Sign Up */}
              <input name="name" onChange={onChangeHandler} value={data.name} type="text" placeholder="Your Name" required />
              <input name="address" onChange={onChangeHandler} value={data.address} type="text" placeholder="Address" required />
              <input name="pincode" onChange={onChangeHandler} value={data.pincode} type="text" placeholder="Pincode" required />
              <input name="phone" onChange={onChangeHandler} value={data.phone} type="text" placeholder="Phone Number" required /> 
            </>
          )}
          {/* Common fields for both */}
          <input name="email" onChange={onChangeHandler} value={data.email} type="email" placeholder="Your Email" required />
          <input name="password" onChange={onChangeHandler} value={data.password} type="password" placeholder="Password" required />
        </div>
        <button type="submit">{currState === "Sign Up" ? "Create Account" : "Login"}</button>
        
        {currState === "Login" ? (
          <p>
            Create a new account?{" "}
            {/* Clear form data on state change */}
            <span onClick={() => { setCurrState("Sign Up"); setData({name: "", email: "", password: "", address: "", pincode: "", phone: ""}); }}>Click Here!</span>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <span onClick={() => setCurrState("Login")}>Sign in</span>
          </p>
        )}
      </form>
    </div>
  );
};

export default Login;