import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { plants } from '../data/plants';
import { addItem } from '../redux/CartSlice';

const ProductList = () => {
    const cartItems = useSelector(state => state.cart);
    const dispatch = useDispatch();
    const categories = [...new Set(plants.map(p => p.category))];

    const handleAddToCart = (plant) => {
        dispatch(addItem(plant));
    };

    return (
        <div className="container" style={{ paddingTop: '120px', paddingBottom: '60px' }}>
            <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '40px', color: '#2d5a27' }}>
                Our Plant Collection
            </h2>

            {categories.map(category => (
                <div key={category} style={{ marginBottom: '60px' }}>
                    <h3 style={{
                        fontSize: '1.8rem',
                        marginBottom: '30px',
                        borderBottom: '2px solid #e0e0e0',
                        paddingBottom: '10px',
                        color: '#4e8d46'
                    }}>
                        {category}
                    </h3>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                        gap: '30px'
                    }}>
                        {plants.filter(p => p.category === category).map(plant => {
                            const isInCart = cartItems.find(item => item.id === plant.id);
                            return (
                                <div key={plant.id} className="glass-morphism" style={{
                                    padding: '20px',
                                    background: 'white',
                                    transition: 'transform 0.3s ease',
                                    boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                                    display: 'flex',
                                    flexDirection: 'column'
                                }}>
                                    <div style={{ height: '250px', marginBottom: '20px', overflow: 'hidden', borderRadius: '15px' }}>
                                        <img src={plant.image} alt={plant.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    </div>
                                    <h4 style={{ fontSize: '1.4rem', marginBottom: '10px' }}>{plant.name}</h4>
                                    <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '15px', flexGrow: 1 }}>{plant.description}</p>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                                        <span style={{ fontWeight: 800, fontSize: '1.2rem', color: '#2d5a27' }}>${plant.price}</span>
                                        <button
                                            className="btn-primary"
                                            onClick={() => handleAddToCart(plant)}
                                            disabled={isInCart}
                                            style={{
                                                opacity: isInCart ? 0.5 : 1,
                                                cursor: isInCart ? 'not-allowed' : 'pointer',
                                                padding: '10px 20px',
                                                fontSize: '0.9rem'
                                            }}
                                        >
                                            {isInCart ? 'Added' : 'Add to Cart'}
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ProductList;
