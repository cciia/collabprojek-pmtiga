import Header from "./components/Header";
import Footer from "./components/Footer";
import CardProduk from "./components/CardProduk";
import Testimoni from "./components/Testimoni";
import GantiWarna from "./components/gantiwarna";
import TampilanGambar from "./components/TampilanGambar";
import Hero from "./components/Hero";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <Hero />

      <GantiWarna />

      <div className="container">
        <h2 className="section-heading">Produk Kami</h2>
        <div style={{ display: "flex", flexWrap: "wrap" }}>
          <CardProduk nama="Kopi Tubruk" harga="Rp25.000" deskripsi="Kopi asli Nusantara dengan cita rasa kuat." />
          <CardProduk nama="Teh Melati" harga="Rp15.000" deskripsi="Teh wangi segar khas Jawa." />
          <CardProduk nama="Cokelat Panas" harga="Rp30.000" deskripsi="Cokelat murni, manis dan creamy." />
        </div>

        <h2 className="section-heading">Testimoni</h2>
        <Testimoni 
          nama="Cia" 
          rating={5} 
          isi="Tempat ini menarik dan nyaman untuk nongki ala anak gen z..."
        />

        <Testimoni 
          nama="Nana" 
          rating={4} 
          isi="Cafe ini bikin betah, wifinya kencang banget buat nugas!"
        />

        <Testimoni 
          nama="Rinto" 
          rating={5} 
          isi="Makanannya enak, pelayanan ramah, pokoknya rekomendasi deh!"
        />

        <Testimoni 
          nama="Rafi" 
          rating={5} 
          isi="josjis"
        />
      </div>

      <TampilanGambar />
      <Footer />
    </>
  );
}

export default App;