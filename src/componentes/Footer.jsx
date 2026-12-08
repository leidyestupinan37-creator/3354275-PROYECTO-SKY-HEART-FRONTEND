import React from 'react';

export default function Footer() {
    return (
        <>
            <style>{`
                .footer-container {
                    width: 100vw !important;
                    max-width: none !important;
                    position: relative !important;
                    left: 50% !important;
                    right: 50% !important;
                    margin-left: -50vw !important;
                    margin-right: -50vw !important;
                    background-color: #B29FE4;
                    padding: 18px 0;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-sizing: border-box;
                    margin-top: auto;
                }

                .footer-text {
                    font-family: 'Poppins', sans-serif;
                    font-size: 0.9rem;
                    color: #ffffff;
                    text-align: center;
                    margin: 0;
                    letter-spacing: 0.5px;
                }
            `}</style>

            <footer className="footer-container">
                <p className="footer-text">
                    © 2026 Tres Corazones | Hecho con fe 🤍
                </p>
            </footer>
        </>
    );
}