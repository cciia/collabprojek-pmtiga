import React, { useState } from 'react';

function GantiWarna() {
  const [warna, setWarna] = useState('white');

  const gantiWarna = () => {
    const warnaAcak = '#' + Math.floor(Math.random() * 16777215).toString(16);
    setWarna(warnaAcak);
  };

  return (
    <div className="color-changer-container" style={{ backgroundColor: warna }}>
      <button onClick={gantiWarna}>
        Ganti Warna Latar
      </button>
    </div>
  );
}

export default GantiWarna;