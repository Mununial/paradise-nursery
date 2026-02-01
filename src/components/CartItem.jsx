import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from '../redux/CartSlice';

const CartItem = ({ onContinueShopping }) => {
    const cartItems = useSelector(state => state.cart);
    const dispatch = useDispatch();

    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const handleUpdateQuantity = (id, newQty) => {
        if (newQty < 1) {
            dispatch(removeItem(id));
        } else {
            dispatch(updateQuantity({ id, quantity: newQty }));
        }
    };

    const handleRemove = (id) => {
        dispatch(removeItem(id));
    };

    return (
        <div className="container" style={{ paddingTop: '120px', paddingBottom: '60px' }}>
            <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '40px', color: '#2d5a27' }}>
                Your Shopping Cart
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '40px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {cartItems.length === 0 ? (
                        <div className="glass-morphism" style={{ padding: '40px', textAlign: 'center', background: 'white' }}>
                            <p style={{ fontSize: '1.2rem', marginBottom: '20px' }}>Your cart is empty.</p>
                            <button className="btn-primary" onClick={onContinueShopping}>Start Shopping</button>
                        </div>
                    ) : (
                        cartItems.map(item => (
                            <div key={item.id} className="glass-morphism" style={{
                                padding: '20px',
                                background: 'white',
                                display: 'grid',
                                gridTemplateColumns: '120px 1fr auto',
                                alignItems: 'center',
                                gap: '20px'
                            }}>
                                <img src={item.image} alt={item.name} style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: '10px' }} />
                                <div>
                                    <h4 style={{ fontSize: '1.2rem', marginBottom: '5px' }}>{item.name}</h4>
                                    <p style={{ color: '#2d5a27', fontWeight: 700 }}>${item.price}</p>
                                    <p style={{ color: '#666', fontSize: '0.8rem', marginTop: '5px' }}>Subtotal: ${item.price * item.quantity}</p>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: '20px', padding: '5px 15px' }}>
                                        <button onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)} style={{ background: 'none', fontSize: '1.2rem', fontWeight: 700 }}>-</button>
                                        <span style={{ margin: '0 15px', minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                                        <button onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)} style={{ background: 'none', fontSize: '1.2rem', fontWeight: 700 }}>+</button>
                                    </div>
                                    <button
                                        onClick={() => handleRemove(item.id)}
                                        style={{ background: '#ff4d4d', color: 'white', padding: '8px 12px', borderRadius: '50%', display: 'flex', alignItems: 'center' }}
                                    >
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <polyline points="3 6 5 6 21 6"></polyline>
                                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div style={{ position: 'sticky', top: '120px', height: 'fit-content' }}>
                    <div className="glass-morphism" style={{ padding: '30px', background: 'white', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
                        <h3 style={{ marginBottom: '20px', paddingBottom: '10px', borderBottom: '1px solid #eee' }}>Order Summary</h3>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                            <span>Total Plants:</span>
                            <span style={{ fontWeight: 600 }}>{totalItems}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px', fontSize: '1.4rem' }}>
                            <span>Total Price:</span>
                            <span style={{ fontWeight: 800, color: '#2d5a27' }}>${totalPrice}</span>
                        </div>
                        <button className="btn-primary" style={{ width: '100%', marginBottom: '15px' }} onClick={() => alert('Coming Soon!')}>
                            Checkout
                        </button>
                        <button
                            onClick={onContinueShopping}
                            style={{ width: '100%', background: 'none', color: '#666', fontWeight: 600 }}
                        >
                            Continue Shopping
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartItem;
