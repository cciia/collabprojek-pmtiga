import { useState } from "react";

function TampilanGambar() {
  const [show, setShow] = useState(false);

  return (
    <div className="tampilan-gambar-container">
      <div className="tampilan-gambar-content">
        <button onClick={() => setShow(!show)} className="show-image-button">
          {show ? "Hide Gambar" : "Show Gambar"}
        </button>
        {show && (
          <img src="/kucing.jpg" alt="Kucing lucu" className="fade-in-image" />
        )}
      </div>
    </div>
  );
}

export default TampilanGambar;