import React from 'react';

export default function ImagenHeroUniforme({ src, alt = "Imagen destacada" }) {
  return (
    <>
      <style>{`
        .hero-bloque-imagen { 
            background: transparent !important; 
            background-color: transparent !important;
            border: none !important;
            box-shadow: none !important;
            width: 440px !important; 
            min-width: 440px !important;
            max-width: 440px !important;
            height: 500px !important; 
            flex: 0 0 440px !important;
            overflow: hidden !important; 
            padding: 0 !important; 
            margin: 0 auto 25px auto !important; 
            display: flex !important; 
            justify-content: center !important; 
            align-items: center !important; 
        }
        
        .logo-central-original { 
            width: 100% !important; 
            height: 100% !important; 
            object-fit: cover !important; 
            display: block !important; 
            border-radius: 20px !important; 
            background: transparent !important;
        }

        @media (max-width: 460px) {
            .hero-bloque-imagen {
                width: 100% !important;
                min-width: 100% !important;
                max-width: 100% !important;
                height: 350px !important;
            }
        }
      `}</style>

      <div className="hero-bloque-imagen">
        <img src={src} className="logo-central-original" alt={alt} />
      </div>
    </>
  );
}