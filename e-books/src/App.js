import React, { createContext, useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import app from "./firebase/firebase";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import BooksPage from "./Components/BooksPage";
import Main from "./Components/Main";
import Signup from "./Components/Signup";
import Login from "./Components/Login";
import Cart from "./Billing/Cart";
import Payment from "./Billing/Payment";
import "./styles.css";

export const UserContext = createContext({});
export const CartContext = createContext({});

export default function App() {
  const auth = getAuth(app);
  const [authenticatedUser, setAuthenticatedUser] = useState(null);
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      setAuthenticatedUser(user || null);
    });
  }, [auth]);

  const removeItem = (itemToRemove) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item !== itemToRemove)
    );
  };

  // Function to handle chat room navigation
  const navigateToChatRoom = () => {
    window.open('http://localhost:8080', '_blank'); // Replace 5000 with your chat server port
  };

  return (
    <div className="App">
      <UserContext.Provider value={authenticatedUser}>
        <CartContext.Provider value={{ cartItems, setCartItems, removeItem }}>
          {/* Add chat button that's visible on all pages */}
          <button 
            onClick={navigateToChatRoom}
            style={{
              position: 'fixed',
              bottom: '20px',
              right: '20px',
              padding: '12px 24px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '25px',
              cursor: 'pointer',
              boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
              zIndex: 1000
            }}
          >
            Open Chat Room
          </button>
          
          <Routes>
            <Route path="/" element={<Main />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/books" element={<BooksPage />} />
            <Route path="/books/:category" element={<BooksPage />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/payment" element={<Payment />} />
          </Routes>
        </CartContext.Provider>
      </UserContext.Provider>
    </div>
  );
}