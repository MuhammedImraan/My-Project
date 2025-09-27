import React from "react";
import '../styles/header.css';

function Header({ headerCount, onCartClick, send }) {
  return (
    <div className="header">
      <h1 className="logo">My Store</h1>

     <div className="button-panel">
        <button onClick={() => send("all")}>All</button>
        <button onClick={() => send("mobile")}>Mobiles</button>
        <button onClick={() => send("laptop")}>Laptops</button>
        <button onClick={() => send("home")}>Home Appliances</button>
        <button onClick={() => send("wearables")}>Smart Wearables</button>
        <button onClick={() => send("electronics")}>Electronics</button>
      </div>

      <div className="cart-container" onClick={onCartClick}> {/* popup opens on click */}
        <img
          src="https://cdn-icons-png.flaticon.com/512/1170/1170678.png"
          alt="cart"
          className="cart-icon"
        />
        <span className="cart-count">{headerCount}</span>
      </div>
    </div>
  );
}

export default Header;
