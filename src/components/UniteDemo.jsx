import React, { useState } from 'react';

export const UniteDemo = () => {
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [cartCount, setCartCount] = useState(2);
  const [addedToast, setAddedToast] = useState(false);
  const [isBagOpen, setIsBagOpen] = useState(false);

  const handleAddToCart = () => {
    setCartCount((prev) => prev + quantity);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2600);
  };

  return (
    <div className="unite-interface" style={{ position: 'relative' }}>
      {/* Toast Notification */}
      {addedToast && (
        <div
          style={{
            position: 'absolute',
            top: '16px',
            right: '24px',
            background: '#1A1A1A',
            color: '#FAFAF8',
            padding: '10px 18px',
            borderRadius: '6px',
            fontSize: '0.75rem',
            fontWeight: 500,
            zIndex: 30,
            boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <span style={{ color: '#27CA40' }}>✓</span> Added {quantity}× Minimal Jacket (Size {selectedSize}) to Bag
        </div>
      )}

      {/* Navigation */}
      <div className="unite-nav">
        <span className="unite-logo">UNITE</span>
        <div className="unite-nav-items">
          <span style={{ color: '#1A1A1A', fontWeight: 600 }}>New Arrivals</span>
          <span>Core Outerwear</span>
          <span>Accessories</span>
        </div>
        <div className="unite-nav-actions">
          <span
            className="unite-cart-icon"
            onClick={() => setIsBagOpen((prev) => !prev)}
            title="View Shopping Bag"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M5 5h10l-1.5 7H6.5L5 5z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
              <circle cx="7" cy="15" r="1" fill="currentColor" />
              <circle cx="13" cy="15" r="1" fill="currentColor" />
            </svg>
            <span className="unite-cart-count">{cartCount}</span>
          </span>
        </div>
      </div>

      {/* Store Content */}
      <div className="unite-content">
        <div className="unite-product">
          {/* Product Visual Presentation */}
          <div className="unite-product-image">
            <div className="unite-product-placeholder">
              <div
                className="unite-product-shape"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'column',
                  gap: '8px'
                }}
              >
                <div style={{ width: '40px', height: '60px', background: '#7A2D3A', borderRadius: '4px', opacity: 0.85 }} />
                <span style={{ fontSize: '0.6rem', color: '#7A2D3A', fontWeight: 600, letterSpacing: '0.1em' }}>
                  HEIRLOOM WOOL
                </span>
              </div>
              <span className="unite-product-tag">IN STOCK • SHIPS TODAY</span>
            </div>
          </div>

          {/* Product Purchasing Flow */}
          <div className="unite-product-info">
            <span className="unite-product-brand">UNITE ATELIER SERIES</span>
            <h4 className="unite-product-name">Architectural Minimal Jacket</h4>
            <div className="unite-product-price">$189.00</div>

            <p style={{ fontSize: '0.78rem', color: '#6B6B6B', lineHeight: 1.6, marginBottom: '20px', fontWeight: 300 }}>
              Tailored from double-faced virgin wool blend. Features concealed magnetic storm flap, welted interior pockets, and horn buttons.
            </p>

            {/* Sizes */}
            <div style={{ marginBottom: '8px', display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem' }}>
              <span style={{ fontWeight: 600 }}>Select Size</span>
              <span style={{ color: '#999' }}>Size Guide</span>
            </div>
            <div className="unite-product-sizes">
              {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
                <span
                  key={size}
                  className={selectedSize === size ? 'unite-size--active' : ''}
                  onClick={() => setSelectedSize(size)}
                  title={`Select size ${size}`}
                >
                  {size}
                </span>
              ))}
            </div>

            {/* Quantity */}
            <div style={{ marginBottom: '8px', fontSize: '0.7rem', fontWeight: 600 }}>Quantity</div>
            <div className="unite-product-qty">
              <button
                className="unite-qty-btn"
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                type="button"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span style={{ minWidth: '24px', textAlign: 'center' }}>{quantity}</span>
              <button
                className="unite-qty-btn"
                onClick={() => setQuantity((prev) => prev + 1)}
                type="button"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            {/* Actions */}
            <button className="unite-add-btn" onClick={handleAddToCart} type="button">
              ADD TO BAG • ${(189 * quantity).toFixed(2)}
            </button>

            <div style={{ marginTop: '14px', display: 'flex', gap: '16px', fontSize: '0.65rem', color: '#999' }}>
              <span>✓ Complimentary Global Express Delivery</span>
              <span>✓ 30-Day Effortless Returns</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Bag Drawer Preview */}
      {isBagOpen && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(26, 26, 26, 0.4)',
            zIndex: 40,
            display: 'flex',
            justifyContent: 'flex-end'
          }}
          onClick={() => setIsBagOpen(false)}
        >
          <div
            style={{
              width: '320px',
              height: '100%',
              background: '#fff',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '-10px 0 30px rgba(0,0,0,0.1)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <span style={{ fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.1em' }}>YOUR BAG ({cartCount})</span>
                <button
                  onClick={() => setIsBagOpen(false)}
                  style={{ border: 'none', background: 'transparent', fontSize: '1.2rem', cursor: 'pointer' }}
                >
                  ×
                </button>
              </div>
              <div style={{ borderBottom: '1px solid #eee', paddingBottom: '12px', marginBottom: '12px' }}>
                <strong style={{ fontSize: '0.8rem', display: 'block' }}>Architectural Minimal Jacket</strong>
                <span style={{ fontSize: '0.72rem', color: '#6B6B6B' }}>Size {selectedSize} • Qty {cartCount}</span>
                <span style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginTop: '4px' }}>
                  ${(189 * cartCount).toFixed(2)}
                </span>
              </div>
              <span style={{ fontSize: '0.7rem', color: '#27CA40' }}>You've qualified for Free Express Shipping</span>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', fontWeight: 700, fontSize: '0.9rem' }}>
                <span>Subtotal</span>
                <span>${(189 * cartCount).toFixed(2)}</span>
              </div>
              <button
                className="btn btn--primary btn--full"
                onClick={() => alert('Proceeding to Checkout Demonstration')}
                type="button"
              >
                PROCEED TO CHECKOUT →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
