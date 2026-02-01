import React from 'react';

const Header = ({ cartCount, onShowProducts, onShowCart, onShowHome }) => {
    return (
        <header className="glass-morphism" style={{
            position: 'fixed',
            top: 0,
            width: '100%',
            zIndex: 1000,
            borderRadius: '0 0 20px 20px',
            padding: '15px 0',
            background: 'rgba(45, 90, 39, 0.9)',
            color: 'white'
        }}>
            <div className="container" style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <div
                    onClick={onShowHome}
                    style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}
                >
                    <div style={{ backgroundColor: '#fff', borderRadius: '50%', padding: '5px' }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2d5a27" strokeWidth="2">
                            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                        </svg>
                    </div>
                    <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Paradise Nursery</h2>
                </div>

                <nav style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
                    <button
                        onClick={onShowProducts}
                        style={{ background: 'none', color: 'white', fontWeight: 600, fontSize: '1rem' }}
                    >
                        Plants
                    </button>
                    <button
                        onClick={onShowAbout}
                        style={{ background: 'none', color: 'white', fontWeight: 600, fontSize: '1rem' }}
                    >
                        About
                    </button>
                    <div
                        onClick={onShowCart}
                        style={{ position: 'relative', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                    >
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="9" cy="21" r="1"></circle>
                            <circle cx="20" cy="21" r="1"></circle>
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                        </svg>
                        {cartCount > 0 && (
                            <span style={{
                                position: 'absolute',
                                top: '-8px',
                                right: '-12px',
                                background: '#d4a373',
                                color: 'white',
                                fontSize: '0.75rem',
                                padding: '2px 6px',
                                borderRadius: '10px',
                                fontWeight: 800
                            }}>
                                {cartCount}
                            </span>
                        )}
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Header;
