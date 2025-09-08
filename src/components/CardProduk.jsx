import React from "react";
import "../App.css";

function CardProduk({ nama, harga, deskripsi }) {
  return (
    <div className="card-item">
      <div className="card-image-wrapper">
        <div className="card-image-placeholder"></div>
      </div>
      <div className="card-content-wrapper">
        <h2 className="card-title">{nama}</h2>
        <p className="card-price">Rp {harga}</p>
        <p className="card-description">{deskripsi}</p>
        <div className="card-action-wrapper">
          <button className="btn btn-beli">Beli</button>
          <button className="btn btn-detail">Detail</button>
        </div>
      </div>
    </div>
  );
}

export default CardProduk;