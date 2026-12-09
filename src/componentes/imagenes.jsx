import React from 'react';

export default function ImagenHeroUniforme({ src, alt = "Imagen destacada" }) {
  return (
    <>
      <style>{`
        .hero-bloque-imagen {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100% !important;
          max-width: 100% !important;
          margin: 18px auto 24px auto;
          padding: 0;
          background: transparent;
          border: none;
          box-shadow: none;
          border-radius: 0 !important;
        }

        .hero-bloque-imagen img.logo-central-original {
          display: block;
          width: 520px !important;
          max-width: 92% !important;
          height: 480px !important;
          margin: 0 auto;
          object-fit: cover;
          object-position: center;
          border: none;
          box-shadow: none;
          border-radius: 0 !important;
        }

        @media (max-width: 768px) {
          .hero-bloque-imagen img.logo-central-original {
            width: 360px !important;
            max-width: 92% !important;
            height: 340px !important;
            margin: 0 auto;
          }
        }
      `}</style>

      <div className="hero-bloque-imagen">
        <img
          src={src}
          className="logo-central-original"
          alt={alt}
        />
      </div>
    </>
  );
}