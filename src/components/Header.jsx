import React from "react";
import "../App.css"; 

function Header() {
  return (
    <header className="header">
      <div className="website-name">
        <h1>Rinto Cafe</h1>
      </div>
      <nav className="navigation">
        <ul>
          <li><a href="#">Home</a></li>
          <li><a href="#">Produk</a></li>
          <li><a href="#">Kontak</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;