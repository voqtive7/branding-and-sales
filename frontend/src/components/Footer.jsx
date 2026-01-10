import React from 'react';
import { Linkedin, Twitter, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-subtle)',
      padding: '80px 24px 40px',
      marginTop: '120px'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr',
          gap: '64px',
          marginBottom: '48px'
        }} className="footer-grid">
          {/* Brand Column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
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
            </div>
            <p style={{
              color: 'var(--text-muted)',
              fontSize: '14px',
              lineHeight: '1.6',
              marginBottom: '24px'
            }}>
              Building revenue engines that combine precision design, AI automation, and human connection to accelerate growth.
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <a href="#" className="footer-social-link" style={{
                width: '40px',
                height: '40px',
                borderRadius: '8px',
                background: 'var(--bg-tertiary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-muted)',
                transition: 'all 0.2s ease',
                textDecoration: 'none'
              }}>
                <Linkedin size={20} />
              </a>
              <a href="#" className="footer-social-link" style={{
                width: '40px',
                height: '40px',
                borderRadius: '8px',
                background: 'var(--bg-tertiary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-muted)',
                transition: 'all 0.2s ease',
                textDecoration: 'none'
              }}>
                <Twitter size={20} />
              </a>
              <a href="#" className="footer-social-link" style={{
                width: '40px',
                height: '40px',
                borderRadius: '8px',
                background: 'var(--bg-tertiary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-muted)',
                transition: 'all 0.2s ease',
                textDecoration: 'none'
              }}>
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h4 style={{
              color: 'var(--text-primary)',
              fontSize: '16px',
              fontWeight: '600',
              marginBottom: '16px'
            }}>Services</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {['Brand Vibe', 'Web Development', 'AI Automation', 'Call Center', 'Growth Analytics'].map((item) => (
                <a key={item} href="#" style={{
                  color: 'var(--text-muted)',
                  fontSize: '14px',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease'
                }} className="footer-link">
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Company Column */}
          <div>
            <h4 style={{
              color: 'var(--text-primary)',
              fontSize: '16px',
              fontWeight: '600',
              marginBottom: '16px'
            }}>Company</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { label: 'About Us', href: '#about' },
                { label: 'Case Studies', href: '#' },
                { label: 'Careers', href: '#' },
                { label: 'Contact', href: '#contact' }
              ].map((item) => (
                <a key={item.label} href={item.href} onClick={(e) => {
                  if (item.href.startsWith('#')) {
                    e.preventDefault();
                    const element = document.getElementById(item.href.substring(1));
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                  }
                }} style={{
                  color: 'var(--text-muted)',
                  fontSize: '14px',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                  cursor: 'pointer'
                }} className="footer-link">
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Column */}
          <div>
            <h4 style={{
              color: 'var(--text-primary)',
              fontSize: '16px',
              fontWeight: '600',
              marginBottom: '16px'
            }}>Contact</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{
                display: 'flex',
                gap: '8px',
                color: 'var(--text-muted)',
                fontSize: '14px'
              }}>
                <Mail size={16} style={{ marginTop: '2px', flexShrink: 0 }} />
                <span>info@voqtive7.com</span>
              </div>
              <div style={{
                display: 'flex',
                gap: '8px',
                color: 'var(--text-muted)',
                fontSize: '14px'
              }}>
                <MapPin size={16} style={{ marginTop: '2px', flexShrink: 0 }} />
                <span>Strategically Led from Australia. Powered by Global Execution.<br/>Operations in: Australia | USA | India | Vietnam | Philippines<br/>24/7 Managed Growth & Revenue Engines</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          paddingTop: '32px',
          borderTop: '1px solid var(--border-subtle)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <p style={{
            color: 'var(--text-muted)',
            fontSize: '14px'
          }}>
            © {new Date().getFullYear()} voqtive7. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '24px' }}>
            <a href="#" style={{
              color: 'var(--text-muted)',
              fontSize: '14px',
              textDecoration: 'none'
            }} className="footer-link">
              Privacy Policy
            </a>
            <a href="#" style={{
              color: 'var(--text-muted)',
              fontSize: '14px',
              textDecoration: 'none'
            }} className="footer-link">
              Terms of Service
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .footer-social-link:hover {
          background: var(--accent-primary) !important;
          color: var(--bg-primary) !important;
          transform: translateY(-2px);
        }
        .footer-link:hover {
          color: var(--accent-primary) !important;
        }
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
