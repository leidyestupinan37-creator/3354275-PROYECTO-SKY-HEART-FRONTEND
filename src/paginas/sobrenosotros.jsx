import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButton from './whatsapp'; // Importamos el componente WhatsAppButton
import { Text } from './texto'; // Importamos el componente Text
import './sobrenosotros.css';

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
                    <Text variant="h1" className="section-title">Sobre Nosotros</Text>
                </div>
            </section>

            <main className="about-container">
                <div className="about-grid">
                    <div className="about-img-wrapper">
                        <img src="img/logo-removebg-preview.png" alt="Nuestra Esencia" className="about-img" />
                    </div>
                    <div className="about-text">
                        <Text variant="h3">Nuestra Esencia</Text>
                        <Text variant="body">Tres Corazones nace con el profundo deseo de llevar amor, fe y devoción a cada hogar de una manera delicada, moderna y espiritual. Nos dedicamos al diseño y distribución de artículos católicos pensados especialmente para acompañar la oración diaria y fortalecer los lazos familiares de nuestra comunidad.</Text>
                        <Text variant="body">Nuestra meta es ofrecer elementos con significado que inspiren un encuentro diario con Dios, uniendo la elegancia minimalista con la tradición de nuestra fe.</Text>
                    </div>
                </div>

                <div className="inspiration-quote">
                    <i className="fas fa-heart" aria-hidden="true"></i>
                    <Text variant="body">"Donde están dos o tres reunidos en mi nombre, allí estoy yo en medio de ellos. Tres Corazones representa el amor puro que nace desde el cielo para habitar en tu vida diaria."</Text>
                </div>

                <div className="locations-section">
                    <Text variant="h3">Nuestras Tiendas</Text>
                    <div className="maps-grid">
                        <div className="map-card">
                            <h4><i className="fas fa-map-marker-alt" aria-hidden="true"></i> Tienda Cajicá</h4>
                            <Text variant="body">Visítanos y conoce de cerca todos nuestros catálogos y detalles especiales.</Text>
                            <iframe className="map-iframe" title="Mapa Tienda Cajicá" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15901.442978716183!2d-74.03757345!3d4.92972415!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f87efd90e0b31%3A0x6bde3347f3b508f2!2sCajic%C3%A1%2C%20Cundinamarca!5e0!3m2!1ses!2sco!4v1717360000000!5m2!1ses!2sco" allowFullScreen="" loading="lazy"></iframe>
                        </div>

                        <div className="map-card">
                            <h4><i className="fas fa-map-marker-alt" aria-hidden="true"></i> Tienda Bogotá</h4>
                            <Text variant="body">Encuentra nuestros productos exclusivos y asesoría personalizada en la ciudad.</Text>
                            <iframe className="map-iframe" title="Mapa Tienda Bogotá" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15904.776632402123!2d-74.072092!3d4.6482837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f9a2b5e2d6771%3A0xda010eb30e7939ab!2sBogot%C3%A1%2C%20Colombia!5e0!3m2!1ses!2sco!4v1717360100000!5m2!1ses!2sco" allowFullScreen="" loading="lazy"></iframe>
                        </div>
                    </div>
                </div>
            </main>

            <div className="social-showcase">
                <div className="social-showcase-content">
                    <Text variant="body">Síguenos en nuestras redes sociales</Text>
                    <div className="social-icons-flex">
                        <a href="https://www.instagram.com/trescorazoness_?igsh=MXBibngxczJyZTRrMw==" className="social-icon-btn" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i className="fab fa-instagram" aria-hidden="true"></i></a>
                        <a href="https://www.facebook.com/share/192MmNfRfh/" className="social-icon-btn" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i className="fab fa-facebook-f" aria-hidden="true"></i></a>
                        <a href="https://www.tiktok.com/@trescorazoness_?_r=1&_t=ZS-96uXAfHb80i" className="social-icon-btn" target="_blank" rel="noopener noreferrer" aria-label="TikTok"><i className="fab fa-tiktok" aria-hidden="true"></i></a>
                    </div>
                </div>
            </div>

            <Footer />

            <WhatsAppButton />
        </>
    );
}