import React from 'react';

export default function WhatsAppButton() {
    return (
        <>
            <style>{`
                .whatsapp-float-container {
                    position: fixed;
                    bottom: 25px;
                    right: 25px;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    z-index: 9999;
                }

                .whatsapp-tooltip {
                    background-color: #ffffff;
                    color: #333333;
                    padding: 8px 14px;
                    border-radius: 20px;
                    font-family: 'Poppins', sans-serif;
                    font-size: 0.875rem;
                    font-weight: 500;
                    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
                    white-space: nowrap;
                    animation: fadeInOut 0.3s ease;
                }

                .whatsapp-floating-btn {
                    width: 55px;
                    height: 55px;
                    background-color: #25d366;
                    color: #ffffff;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 1.8rem;
                    box-shadow: 0 4px 12px rgba(37, 211, 102, 0.4);
                    text-decoration: none;
                    transition: transform 0.3s ease, box-shadow 0.3s ease;
                }

                .whatsapp-floating-btn:hover {
                    transform: scale(1.08);
                    box-shadow: 0 6px 20px rgba(37, 211, 102, 0.6);
                }
            `}</style>

            <div className="whatsapp-float-container">
                <div className="whatsapp-tooltip">
                    ¿Te podemos ayudar? 🤍
                </div>
                <a 
                    href="https://wa.me/573332333347?text=Hola%20Tres%20Corazones%E2%99%A5" 
                    className="whatsapp-floating-btn" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    aria-label="Contacto por WhatsApp"
                >
                    <i className="fab fa-whatsapp" aria-hidden="true"></i>
                </a>
            </div>
        </>
    );
}