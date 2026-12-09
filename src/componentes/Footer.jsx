import React from 'react';

export default function Footer() {
    return (
        <>
            <style>{`
                footer.tc-footer-full {
                    position: relative !important;
                    left: 50% !important;
                    transform: translateX(-50%) !important;
                    width: 100vw !important;
                    min-width: 100vw !important;
                    max-width: 100vw !important;
                    margin: 0 !important;
                    margin-top: auto !important;
                    background-color: #B29FE4 !important;
                    min-height: 58px;
                    padding: 16px 24px;
                    display: flex !important;
                    align-items: center !important;
                    justify-content: center !important;
                    box-sizing: border-box !important;
                    z-index: 1;
                }

                footer.tc-footer-full .tc-footer-text {
                    font-family: 'Poppins', sans-serif !important;
                    font-size: 0.92rem;
                    font-weight: 400;
                    color: #ffffff !important;
                    text-align: center;
                    margin: 0;
                    line-height: 1.4;
                    letter-spacing: 0.4px;
                }

                @media (max-width: 576px) {
                    footer.tc-footer-full {
                        padding: 14px 16px;
                    }
                    footer.tc-footer-full .tc-footer-text {
                        font-size: 0.85rem;
                    }
                }
            `}</style>

            <footer className="tc-footer-full">
                <p className="tc-footer-text">
                    © 2026 Tres Corazones | Hecho con fe 🤍
                </p>
            </footer>
        </>
    );
}