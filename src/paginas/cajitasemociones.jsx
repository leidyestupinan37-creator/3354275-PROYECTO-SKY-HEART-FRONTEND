import React, { useState, useEffect } from "react";
import Navbar from "../componentes/Navbar";
import Footer from "../componentes/Footer";
import Whatsapp from "../componentes/whatsapp";
import TarjetaProducto from "../componentes/tarjetas";
import { Texto } from "../componentes/texto.jsx";
import Imagenes from "../componentes/imagenes";
import "../styles/cajitasemociones.css";

import cajitasEmocionesHeroImg from "../assets/cajitas-emociones-1.jpeg";
import momentosConDiosImg from "../assets/cajita-emociones-2.jpeg";
import cajaEsperanzaImg from "../assets/cajita-emociones-3.jpeg";
import versiculosDiaImg from "../assets/cajita-emociones-4.jpeg";

export default function CajitasEmociones() {
  const [cartCount, setCartCount] = useState(0);
  const [addedId, setAddedId] = useState(null);

  const productos = [
    {
      id: 1,
      nombre: "64 Momentos con Dios",
      precio: 90000,
      imagen: momentosConDiosImg,
    },
    {
      id: 2,
      nombre: "Caja de Esperanza",
      precio: 90000,
      imagen: cajaEsperanzaImg,
    },
    {
      id: 3,
      nombre: "Versículos para Cada Día",
      precio: 90000,
      imagen: versiculosDiaImg,
    },
  ];

  const actualizar = () => {
    let c = JSON.parse(localStorage.getItem("carritoTresCorazones")) || [];
    setCartCount(c.reduce((s, i) => s + parseInt(i.cantidad, 10), 0));
  };

  useEffect(() => {
    actualizar();
  }, []);

  const agregarAlCarrito = (p) => {
    let c = JSON.parse(localStorage.getItem("carritoTresCorazones")) || [];
    let productoObj = {
      id: String(p.id),
      nombre: p.nombre,
      precio: String(p.precio),
      cantidad: 1,
      imagen: p.imagen,
    };
    let eItem = c.find((i) => i.id === productoObj.id);

    if (eItem) {
      eItem.cantidad++;
    } else {
      c.push(productoObj);
    }

    localStorage.setItem("carritoTresCorazones", JSON.stringify(c));
    actualizar();

    setAddedId(p.id);
    setTimeout(() => {
      setAddedId(null);
    }, 1000);
  };

  return (
    <div className="cajitas-page-wrapper">
      <Navbar cartCount={cartCount} />

      <section className="hero-section">
        <div className="row g-0 w-100 flex-column align-items-center m-0">
          <div className="col-12 text-center pt-5 pb-3 px-5">
            <h1>CAJITAS EMOCIONES</h1>
          </div>
          <div className="col-12 hero-image-container">
            <Imagenes src={cajitasEmocionesHeroImg} alt="Cajitas Emociones Tres Corazones" />
          </div>
          <div className="col-12 text-center px-4">
            <Texto className="hero-descripcion">
              Un espacio de oración con 64 tarjetas diseñadas para entregar cada una de tus 9 emociones a Dios, encontrando paz en sus versículos, hermosas canciones y reflexiones.
            </Texto>
          </div>
        </div>
      </section>

      <main className="w-100 my-5 py-4 px-2 px-md-4 modelos-section">
        <h2 className="text-center mb-5">MODELOS DISPONIBLES</h2>

        <div className="grid-productos" id="contenedor-productos">
          {productos.map((p) => (
            <TarjetaProducto
              key={p.id}
              producto={p}
              onAgregarAlCarrito={agregarAlCarrito}
              isAdded={addedId === p.id}
            />
          ))}
        </div>
      </main>

      <Whatsapp />

      <div className="footer-slot">
        <Footer />
      </div>
    </div>
  );
}