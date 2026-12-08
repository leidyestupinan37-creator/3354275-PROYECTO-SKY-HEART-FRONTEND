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
                    box-shadow: 0 4px 12px rgba(37, 211, 102, 0.4);
                    text-decoration: none;
                    transition: transform 0.3s ease, box-shadow 0.3s ease;
                }

                .whatsapp-floating-btn:hover {
                    transform: scale(1.08);
                    box-shadow: 0 6px 20px rgba(37, 211, 102, 0.6);
                }

                .whatsapp-floating-btn svg {
                    width: 28px;
                    height: 28px;
                    fill: currentColor;
                    display: block;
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
                    <svg viewBox="0 0 32 32" aria-hidden="true">
                        <path d="M16 2C8.268 2 2 8.268 2 16c0 2.77.807 5.354 2.201 7.53L2.76 29.24l5.88-1.542A13.93 13.93 0 0 0 16 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm7.744 19.726c-.324.913-1.884 1.744-2.616 1.855-.672.103-1.523.146-2.456-.151-.566-.18-1.292-.42-2.22-.819-3.908-1.688-6.46-5.622-6.655-5.881-.195-.26-1.588-2.112-1.588-4.028 0-1.916 1.004-2.858 1.36-3.248.356-.39.778-.487 1.037-.487.26 0 .519.003.746.014.239.012.56-.091.876.668.324.78 1.102 2.687 1.199 2.882.097.195.162.422.032.682-.13.26-.195.422-.39.65-.195.227-.41.507-.585.681-.195.195-.398.406-.171.796.227.39 1.009 1.664 2.167 2.696 1.488 1.327 2.743 1.738 3.132 1.933.39.195.617.162.844-.097.227-.26.973-1.135 1.233-1.525.26-.39.519-.325.876-.195.356.13 2.268 1.07 2.657 1.265.39.195.649.292.746.454.097.162.097.941-.227 1.854z" />
                    </svg>
                </a>
            </div>
        </>
    );
}