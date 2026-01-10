import React from 'react';
import { Users, Clock, TrendingUp, CheckCircle } from 'lucide-react';

const MissingLink = () => {
  const benefits = [
    {
      icon: Clock,
      title: 'Instant Response',
      description: 'Leads contacted within 5 minutes of capture'
    },
    {
      icon: Users,
      title: 'Professional Team',
      description: 'India-based experts trained in your brand voice'
    },
    {
      icon: TrendingUp,
      title: 'Higher Conversion',
      description: 'Up to 3x better close rates than digital-only'
    },
    {
      icon: CheckCircle,
      title: 'Full Integration',
      description: 'Seamless handoff from AI to human touchpoint'
    }
  ];

  return (
    <section id="missing-link" style={{
      padding: '120px 0',
      background: 'var(--bg-secondary)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '64px',
          alignItems: 'center'
        }} className="missing-link-grid">
          {/* Left Content */}
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'var(--accent-bg)',
              border: '1px solid var(--accent-primary)',
              borderRadius: '20px',
              padding: '8px 16px',
              marginBottom: '16px'
            }}>
              <span style={{ 
                color: 'var(--accent-primary)', 
                fontSize: '14px',
                fontWeight: '600'
              }}>The Missing Link</span>
            </div>
            
            <h2 className="display-md" style={{ marginBottom: '24px' }}>
              Where Digital Leads Meet <span style={{ color: 'var(--accent-primary)' }}>Human Connection</span>
            </h2>
            
            <p className="body-lg" style={{ marginBottom: '32px' }}>
              Most businesses lose 67% of leads due to slow follow-up. Our offshore call center team bridges the gap between AI capture and closed deals with immediate, personalized human touch.
            </p>

            {/* Benefits Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '24px',
              marginBottom: '32px'
            }}>
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div key={index}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '8px',
                      background: 'var(--bg-tertiary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '12px',
                      color: 'var(--accent-primary)'
                    }}>
                      <Icon size={20} />
                    </div>
                    <h4 style={{
                      fontSize: '16px',
                      fontWeight: '600',
                      marginBottom: '4px',
                      color: 'var(--text-primary)'
                    }}>{benefit.title}</h4>
                    <p style={{
                      fontSize: '14px',
                      color: 'var(--text-muted)'
                    }}>{benefit.description}</p>
                  </div>
                );
              })}
            </div>

            <button onClick={() => {
              const element = document.getElementById('contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }} className="btn-primary">
              Activate Your Call Center Team
            </button>
          </div>

          {/* Right Image */}
          <div style={{ position: 'relative' }}>
            <div style={{
              borderRadius: '16px',
              overflow: 'hidden',
              border: '1px solid var(--border-subtle)',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)'
            }}>
              <img 
                src="https://images.pexels.com/photos/8866809/pexels-photo-8866809.jpeg"
                alt="Professional call center team"
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block'
                }}
              />
            </div>
            {/* Floating stat card */}
            <div style={{
              position: 'absolute',
              bottom: '24px',
              right: '24px',
              background: 'rgba(17, 17, 19, 0.95)',
              backdropFilter: 'blur(12px)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '12px',
              padding: '20px 24px'
            }}>
              <div style={{
                fontSize: '32px',
                fontWeight: '700',
                color: 'var(--accent-primary)',
                marginBottom: '4px'
              }}>3.2x</div>
              <div style={{
                fontSize: '14px',
                color: 'var(--text-secondary)'
              }}>Average Conversion Lift</div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .missing-link-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default MissingLink;
