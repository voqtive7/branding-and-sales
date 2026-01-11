import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      background: 'rgba(17, 17, 19, 0.9)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      zIndex: 1000,
      padding: '20px 0'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        {/* Logo - Clickable to scroll to top */}
        <a 
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '12px',
            textDecoration: 'none',
            cursor: 'pointer'
          }}
        >
          <div style={{
            background: 'var(--accent-primary)',
            width: '40px',
            height: '40px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: '900',
            color: 'var(--bg-primary)',
            fontSize: '20px'
          }}>V7</div>
          <span style={{ 
            fontSize: '24px', 
            fontWeight: '700',
            color: 'var(--text-primary)'
          }}>voqtive7</span>
        </a>

        {/* Desktop Menu */}
        <div style={{
          display: 'flex',
          gap: '32px',
          alignItems: 'center'
        }} className="desktop-menu">
          <button onClick={() => scrollToSection('services')} className="btn-ghost" style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--text-secondary)',
            fontSize: '16px',
            fontWeight: '500',
            cursor: 'pointer',
            transition: 'color 0.2s ease'
          }}>Services</button>
          <button onClick={() => scrollToSection('framework')} className="btn-ghost" style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--text-secondary)',
            fontSize: '16px',
            fontWeight: '500',
            cursor: 'pointer',
            transition: 'color 0.2s ease'
          }}>Framework</button>
          <button onClick={() => scrollToSection('about')} className="btn-ghost" style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--text-secondary)',
            fontSize: '16px',
            fontWeight: '500',
            cursor: 'pointer',
            transition: 'color 0.2s ease'
          }}>About</button>
          <button onClick={() => scrollToSection('industries')} className="btn-ghost" style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--text-secondary)',
            fontSize: '16px',
            fontWeight: '500',
            cursor: 'pointer',
            transition: 'color 0.2s ease'
          }}>Industries</button>
          <button onClick={() => scrollToSection('contact')} className="btn-primary">
            Book Your Growth Audit
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="mobile-menu-btn"
          style={{
            display: 'none',
            background: 'transparent',
            border: 'none',
            color: 'var(--text-primary)',
            cursor: 'pointer'
          }}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="mobile-menu" style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: 'var(--bg-secondary)',
          borderBottom: '1px solid var(--border-subtle)',
          padding: '24px'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <button onClick={() => scrollToSection('services')} style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-secondary)',
              fontSize: '16px',
              padding: '12px',
              textAlign: 'left',
              cursor: 'pointer'
            }}>Services</button>
            <button onClick={() => scrollToSection('framework')} style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-secondary)',
              fontSize: '16px',
              padding: '12px',
              textAlign: 'left',
              cursor: 'pointer'
            }}>Framework</button>
            <button onClick={() => scrollToSection('about')} style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-secondary)',
              fontSize: '16px',
              padding: '12px',
              textAlign: 'left',
              cursor: 'pointer'
            }}>About</button>
            <button onClick={() => scrollToSection('industries')} style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-secondary)',
              fontSize: '16px',
              padding: '12px',
              textAlign: 'left',
              cursor: 'pointer'
            }}>Industries</button>
            <button onClick={() => scrollToSection('contact')} className="btn-primary">
              Book Your Growth Audit
            </button>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-menu {
            display: none !important;
          }
          .mobile-menu-btn {
            display: block !important;
          }
        }
        .btn-ghost:hover {
          color: var(--text-primary);
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
