import React from 'react';

const AboutUs = () => {
    return (
        <div className="container" style={{ paddingTop: '120px', paddingBottom: '60px', textAlign: 'center' }}>
            <div className="glass-morphism" style={{ padding: '60px', background: 'white', maxWidth: '800px', margin: '0 auto' }}>
                <h2 style={{ fontSize: '3rem', color: '#2d5a27', marginBottom: '30px' }}>About Paradise Nursery</h2>
                <div style={{ fontSize: '1.2rem', color: '#444', lineHeight: '1.8', textAlign: 'left' }}>
                    <p style={{ marginBottom: '20px' }}>
                        Welcome to <strong>Paradise Nursery</strong>, your premier destination for high-quality,
                        hand-picked indoor plants. We believe that every home deserves a touch of nature,
                        and our mission is to make plant parenthood accessible and enjoyable for everyone.
                    </p>
                    <p style={{ marginBottom: '20px' }}>
                        Our nursery focuses on sourcing health-conscious plants that not only beautify your
                        living space but also improve your well-being through air purification and stress reduction.
                        From the resilient Snake Plant to the elegant Peace Lily, each plant in our collection
                        is cared for with love until it reaches its forever home.
                    </p>
                    <p>
                        Whether you're a seasoned green thumb or just starting your journey, our team is here
                        to guide you. Join us in bringing the serenity of the outdoors, inside.
                    </p>
                </div>
                <div style={{ marginTop: '40px', display: 'flex', justifyContent: 'center', gap: '30px' }}>
                    <div style={{ textAlign: 'center' }}>
                        <h4 style={{ color: '#2d5a27', fontSize: '1.5rem' }}>500+</h4>
                        <p style={{ fontSize: '0.9rem', color: '#666' }}>Happy Customers</p>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <h4 style={{ color: '#2d5a27', fontSize: '1.5rem' }}>50+</h4>
                        <p style={{ fontSize: '0.9rem', color: '#666' }}>Plant Varieties</p>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <h4 style={{ color: '#2d5a27', fontSize: '1.5rem' }}>24/7</h4>
                        <p style={{ fontSize: '0.9rem', color: '#666' }}>Support</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutUs;
