import React from 'react';
import heroImg from '../assets/plants/hero.png';

const LandingPage = ({ onStart }) => {
    return (
        <div className="landing-page">
            <div className="glass-morphism landing-content">
                <h1 style={{ fontSize: '4rem', fontWeight: 800, marginBottom: '20px', lineHeight: 1.1 }}>
                    Paradise Nursery
                </h1>
                <p style={{ fontSize: '1.2rem', marginBottom: '30px', opacity: 0.9 }}>
                    Where Greenery Meets Serenity. Discover our curated collection of indoor plants
                    to transform your home into a lush sanctuary.
                </p>
                <button className="btn-primary" style={{ fontSize: '1.1rem', padding: '16px 40px' }} onClick={onStart}>
                    Get Started
                </button>
            </div>
        </div>
    );
};

export default LandingPage;
