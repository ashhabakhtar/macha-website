'use client';
import { useState } from 'react';
import { Product } from './ProductsSection';

interface CartItem extends Product { quantity: number; }

interface CartDrawerProps {
  items: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onRemove: (id: number) => void;
  onUpdateQty: (id: number, qty: number) => void;
}

export default function CartDrawer({ items, isOpen, onClose, onRemove, onUpdateQty }: CartDrawerProps) {
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const shipping = subtotal > 80 ? 0 : 9.99;
  const total = subtotal + shipping;
  const count = items.reduce((s, i) => s + i.quantity, 0);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`cart-overlay ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        className={`cart-drawer ${isOpen ? 'open' : ''}`}
        role="dialog"
        aria-label="Shopping cart"
        aria-modal="true"
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.5rem', borderBottom: '1px solid rgba(74,124,89,0.18)' }}>
          <div>
            <h2 style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.25rem', fontWeight: 700, color: 'white' }}>Your Cart</h2>
            <p style={{ fontSize: '0.72rem', color: 'rgba(245,240,232,0.38)', marginTop: '2px' }}>
              {count === 0 ? 'No items yet' : `${count} item${count > 1 ? 's' : ''}`}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close cart"
            style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(245,240,232,0.55)', cursor: 'pointer', transition: 'color 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'white')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,240,232,0.55)')}
          >
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <line x1="1" y1="1" x2="13" y2="13" /><line x1="13" y1="1" x2="1" y2="13" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.25rem' }}>
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🍵</div>
              <p style={{ fontSize: '0.88rem', color: 'rgba(245,240,232,0.4)' }}>Your cart is empty</p>
              <p style={{ fontSize: '0.75rem', color: 'rgba(245,240,232,0.22)', marginTop: '0.4rem', marginBottom: '1.5rem' }}>Start with our bestseller</p>
              <button onClick={onClose} className="btn btn--primary">Shop Now</button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {items.map(item => (
                <div key={item.id} className="card" style={{ padding: '1rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  {/* Icon */}
                  <div style={{ width: '52px', height: '52px', borderRadius: '10px', background: `${item.accentColor}18`, border: `1px solid ${item.accentColor}28`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', flexShrink: 0 }}>
                    {item.emoji}
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'white', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.name}</p>
                    <p style={{ fontSize: '0.7rem', color: 'rgba(245,240,232,0.38)', marginTop: '2px' }}>{item.weight} · {item.grade}</p>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.75rem' }}>
                      {/* Qty controls */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <button
                          onClick={() => item.quantity > 1 ? onUpdateQty(item.id, item.quantity - 1) : onRemove(item.id)}
                          aria-label="Decrease"
                          style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', lineHeight: 1 }}
                        >−</button>
                        <span style={{ fontSize: '0.85rem', color: 'white', minWidth: '16px', textAlign: 'center' }}>{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                          aria-label="Increase"
                          style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', lineHeight: 1 }}
                        >+</button>
                      </div>
                      <span style={{ fontFamily: 'Playfair Display,serif', fontSize: '1rem', fontWeight: 700, background: 'linear-gradient(135deg,#a8d5a2,#7db87a)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => onRemove(item.id)}
                    aria-label={`Remove ${item.name}`}
                    style={{ background: 'none', border: 'none', color: 'rgba(245,240,232,0.2)', cursor: 'pointer', transition: 'color 0.2s', flexShrink: 0, paddingTop: '2px' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'rgba(245,240,232,0.6)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,240,232,0.2)')}
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div style={{ borderTop: '1px solid rgba(74,124,89,0.18)', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Free shipping bar */}
            {subtotal < 80 && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'rgba(245,240,232,0.38)', marginBottom: '0.5rem' }}>
                  <span>Free shipping at $80</span>
                  <span>${(80 - subtotal).toFixed(2)} to go</span>
                </div>
                <div style={{ height: '3px', borderRadius: '3px', background: 'rgba(255,255,255,0.06)' }}>
                  <div style={{ height: '100%', borderRadius: '3px', background: 'linear-gradient(90deg,#4a7c59,#7db87a)', width: `${Math.min((subtotal / 80) * 100, 100)}%`, transition: 'width 0.5s ease' }} />
                </div>
              </div>
            )}

            {/* Totals */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'rgba(245,240,232,0.45)' }}>
                <span>Subtotal</span><span>${subtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'rgba(245,240,232,0.45)' }}>
                <span>Shipping</span><span>{shipping === 0 ? '🎉 Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'white', fontWeight: 700, paddingTop: '0.5rem', borderTop: '1px solid rgba(255,255,255,0.05)', fontSize: '1rem' }}>
                <span>Total</span>
                <span style={{ fontFamily: 'Playfair Display,serif', background: 'linear-gradient(135deg,#a8d5a2,#7db87a)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>${total.toFixed(2)}</span>
              </div>
            </div>

            <button className="btn btn--primary" id="checkout-button" style={{ width: '100%' }}>
              Proceed to Checkout →
            </button>
            <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '0.75rem', color: 'rgba(245,240,232,0.3)', cursor: 'pointer', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'rgba(245,240,232,0.6)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,240,232,0.3)')}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
