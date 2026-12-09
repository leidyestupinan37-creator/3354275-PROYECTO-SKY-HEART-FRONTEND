import React from 'react';
import Navbar from "../componentes/Navbar";
import Whatsapp from "../componentes/whatsapp";
import Footer from "../componentes/Footer";
import { Texto } from "../componentes/texto.jsx";
import '../styles/sobrenosotros.css';

import logoImg from "../assets/LOGO.jpeg";

export default function SobreNosotros() {
    return (
        <>
            <style>{`
                :root {
                    --h1-size: 2.025rem;      
                    --h2-size: 1.5rem;    
                    --h3-size: 1.375rem;   
                    --body-size: 1rem;    
                    --small-size: 0.875rem;
                    --font-heading: 'Playfair Display', serif;
                    --font-body: 'Poppins', sans-serif;
                }

                body { 
                    font-family: var(--font-body); 
                    font-size: var(--body-size); 
                    font-weight: 400; 
                    margin: 0;
                    overflow-x: hidden;
                }

                /* Cabecera de lado a lado con fondo blanco y texto centrado */
                .about-header {
                    width: 100vw !important;
                    max-width: none !important;
                    position: relative;
                    left: 50%;
                    right: 50%;
                    margin-left: -50vw;
                    margin-right: -50vw;
                    background-color: #ffffff;
                    padding: 40px 0;
                    margin-bottom: 40px;
                }

                .about-header-content {
                    max-width: 1200px;
                    margin: 0 auto;
                    text-align: center;
                    padding: 0 20px;
                }

                .about-img-wrapper svg,
                .inspiration-quote svg,
                .map-card h4 svg,
                .social-icon-btn svg {
                    display: inline-block;
                    vertical-align: middle;
                    flex-shrink: 0;
                }

                /* Sección de redes sociales de lado a lado con texto centrado */
                .social-showcase {
                    width: 100vw !important;
                    max-width: none !important;
                    position: relative !important;
                    left: 50% !important;
                    right: 50% !important;
                    margin-left: -50vw !important;
                    margin-right: -50vw !important;
                    background-color: #ffffff;
                    padding: 40px 0;
                    margin-top: 40px;
                }

                .social-showcase-content {
                    max-width: 1200px;
                    margin: 0 auto;
                    text-align: center;
                    padding: 0 20px;
                }
            `}</style>

            <Navbar />

            <section className="about-header">
                <div className="about-header-content">
                    <Texto variant="h1" className="section-title">Sobre Nosotros</Texto>
                </div>
            </section>

            <main className="about-container">
                <div className="about-grid">
                    <div className="about-img-wrapper">
                        <img src={logoImg} alt="Nuestra Esencia" className="about-img" />
                    </div>
                    <div className="about-text">
                        <Texto variant="h3">Nuestra Esencia</Texto>
                        <Texto variant="body">Tres Corazones nace con el profundo deseo de llevar amor, fe y devoción a cada hogar de una manera delicada, moderna y espiritual. Nos dedicamos al diseño y distribución de artículos católicos pensados especialmente para acompañar la oración diaria y fortalecer los lazos familiares de nuestra comunidad.</Texto>
                        <Texto variant="body">Nuestra meta es ofrecer elementos con significado que inspiren un encuentro diario con Dios, uniendo la elegancia minimalista con la tradición de nuestra fe.</Texto>
                    </div>
                </div>

                <div className="inspiration-quote">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                    <Texto variant="body">"Donde están dos o tres reunidos en mi nombre, allí estoy yo en medio de ellos. Tres Corazones representa el amor puro que nace desde el cielo para habitar en tu vida diaria."</Texto>
                </div>

                <div className="locations-section">
                    <Texto variant="h3">Nuestras Tiendas</Texto>
                    <div className="maps-grid">
                        <div className="map-card">
                            <h4>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                                </svg>{' '}
                                Tienda Cajicá
                            </h4>
                            <Texto variant="body">Visítanos y conoce de cerca todos nuestros catálogos y detalles especiales.</Texto>
                            <iframe className="map-iframe" title="Mapa Tienda Cajicá" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15901.442978716183!2d-74.03757345!3d4.92972415!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f87efd90e0b31%3A0x6bde3347f3b508f2!2sCajic%C3%A1%2C%20Cundinamarca!5e0!3m2!1ses!2sco!4v1717360000000!5m2!1ses!2sco" allowFullScreen="" loading="lazy"></iframe>
                        </div>

                        <div className="map-card">
                            <h4>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                                </svg>{' '}
                                Tienda Bogotá
                            </h4>
                            <Texto variant="body">Encuentra nuestros productos exclusivos y asesoría personalizada en la ciudad.</Texto>
                            <iframe className="map-iframe" title="Mapa Tienda Bogotá" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15904.776632402123!2d-74.072092!3d4.6482837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f9a2b5e2d6771%3A0xda010eb30e7939ab!2sBogot%C3%A1%2C%20Colombia!5e0!3m2!1ses!2sco!4v1717360100000!5m2!1ses!2sco" allowFullScreen="" loading="lazy"></iframe>
                        </div>
                    </div>
                </div>
            </main>

            <div className="social-showcase">
                <div className="social-showcase-content">
                    <Texto variant="body">Síguenos en nuestras redes sociales</Texto>
                    <div className="social-icons-flex">
                        <a href="https://www.instagram.com/trescorazoness_?igsh=MXBibngxczJyZTRrMw==" className="social-icon-btn" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                            </svg>
                        </a>
                        <a href="https://www.facebook.com/share/192MmNfRfh/" className="social-icon-btn" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                            </svg>
                        </a>
                        <a href="https://www.tiktok.com/@trescorazoness_?_r=1&_t=ZS-96uXAfHb80i" className="social-icon-btn" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>

            <Footer />

            <Whatsapp />
        </>
    );
}