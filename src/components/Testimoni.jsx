import React from "react";
import "../App.css";

function Testimoni({ nama, isi, rating }) {
  const stars = "⭐".repeat(rating);

  return (
    <div className="testimoni">
      <p className="testimoni-nama">{nama}</p>
      <p className="testimoni-stars">{stars}</p>
      <p className="testimoni-isi">{isi}</p>
    </div>
  );
}

export default Testimoni;