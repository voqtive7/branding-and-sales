import React from 'react';
import { Users, Award, Target, Rocket } from 'lucide-react';

const AboutUs = () => {
  const values = [
    {
      icon: Target,
      title: 'Outcome-Driven',
      description: 'We measure success by your revenue growth, not deliverables'
    },
    {
      icon: Rocket,
      title: 'Full-Stack Growth',
      description: 'From design to deployment, automation to analytics—we handle it all'
    },
    {
      icon: Users,
      title: 'True Partnership',
      description: 'Your growth is our obsession. We succeed only when you scale'
    },
    {
      icon: Award,
      title: 'Proven Results',
      description: 'Average 237% revenue increase across our partner portfolio'
    }
  ];

  return (
    <section id="about" style={{
      padding: '120px 0',
      background: 'var(--bg-secondary)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background decoration */}
      <div style={{
        position: 'absolute',
        top: '-200px',
        right: '-200px',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(0, 157, 255, 0.08) 0%, transparent 70%)',
        borderRadius: '50%'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '80px',
          alignItems: 'center'
        }} className="about-grid">
          {/* Left Content */}
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(0, 157, 255, 0.1)',
              border: '1px solid var(--electric-blue)',
              borderRadius: '20px',
              padding: '8px 16px',
              marginBottom: '16px'
            }}>
              <span style={{ 
                color: 'var(--electric-blue)', 
                fontSize: '14px',
                fontWeight: '600'
              }}>About voqtive7</span>
            </div>
            
            <h2 className="display-md" style={{ marginBottom: '24px' }}>
              We're Not an Agency. <br/>We're Your <span style={{ color: 'var(--accent-primary)' }}>Growth Partner</span>
            </h2>
            
            <p className="body-lg" style={{ marginBottom: '24px' }}>
              voqtive7 is not an agency. We are a growth partner that designs, activates, and scales your entire customer acquisition and conversion engine — from first click to real conversations.
            </p>

            <p className="body-md" style={{ marginBottom: '32px', color: 'var(--text-muted)' }}>
              While others deliver files and reports, we deliver revenue. Our 7-layer framework combines cutting-edge technology with human expertise to create complete revenue engines that actually work.
            </p>

            <div style={{
              background: 'var(--bg-primary)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '12px',
              padding: '24px',
              marginBottom: '32px'
            }}>
              <div style={{
                fontSize: '14px',
                fontWeight: '600',
                color: 'var(--accent-primary)',
                marginBottom: '12px',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>Our Promise</div>
              <p style={{
                fontSize: '18px',
                color: 'var(--text-primary)',
                lineHeight: '1.6',
                fontStyle: 'italic'
              }}>
                "We operate as your growth partner, not a service provider. Every system we build and every strategy we deploy is designed to drive real, measurable growth."
              </p>
            </div>

            <button onClick={() => {
              const element = document.getElementById('contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }} className="btn-primary">
              Partner With Us
            </button>
          </div>

          {/* Right Content - Values Grid */}
          <div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '24px'
            }}>
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div key={index} style={{
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '16px',
                    padding: '32px 24px',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                    animation: `fade-in-up 0.6s ease-out ${index * 0.1}s backwards`
                  }} className="value-card">
                    <div style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '12px',
                      background: 'var(--accent-bg)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '16px',
                      color: 'var(--accent-primary)'
                    }}>
                      <Icon size={24} />
                    </div>
                    <h4 style={{
                      fontSize: '18px',
                      fontWeight: '600',
                      color: 'var(--text-primary)',
                      marginBottom: '8px'
                    }}>{value.title}</h4>
                    <p style={{
                      fontSize: '14px',
                      color: 'var(--text-muted)',
                      lineHeight: '1.6'
                    }}>{value.description}</p>
                  </div>
                );
              })}
            </div>

            {/* Stats */}
            <div style={{
              marginTop: '32px',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: '24px',
              background: 'var(--bg-primary)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '16px',
              padding: '24px'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize: '28px',
                  fontWeight: '700',
                  color: 'var(--accent-primary)',
                  marginBottom: '4px'
                }}>50+</div>
                <div style={{
                  fontSize: '12px',
                  color: 'var(--text-muted)'
                }}>Growth Partners</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize: '28px',
                  fontWeight: '700',
                  color: 'var(--accent-primary)',
                  marginBottom: '4px'
                }}>$12M+</div>
                <div style={{
                  fontSize: '12px',
                  color: 'var(--text-muted)'
                }}>Revenue Generated</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize: '28px',
                  fontWeight: '700',
                  color: 'var(--accent-primary)',
                  marginBottom: '4px'
                }}>98%</div>
                <div style={{
                  fontSize: '12px',
                  color: 'var(--text-muted)'
                }}>Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .value-card:hover {
          transform: translateY(-4px);
          border-color: var(--accent-primary);
          box-shadow: 0 12px 24px rgba(0, 0, 0, 0.3);
        }

        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default AboutUs;
