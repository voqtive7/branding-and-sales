import React from 'react';
import { Clock, TrendingUp, CheckCircle, Target, Zap, Shield } from 'lucide-react';

const MissingLink = () => {
  const benefits = [
    {
      icon: Clock,
      title: 'Instant Response',
      description: 'Leads contacted within 5 minutes of capture'
    },
    {
      icon: Target,
      title: 'Expert Team',
      description: 'Professional specialists trained in your brand voice'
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

  const problems = [
    { icon: Zap, text: 'Leads die in inbox because business owners are too busy' },
    { icon: Shield, text: '67% of leads lost due to slow follow-up' },
    { icon: Target, text: 'Gap between digital interest and actual revenue' }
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
              }}>Voice Active</span>
            </div>
            
            <h2 className="display-md" style={{ marginBottom: '24px' }}>
              From Digital Interest to <span style={{ color: 'var(--accent-primary)' }}>Closed Revenue</span>
            </h2>

            {/* The Problem Section */}
            <div style={{
              background: 'var(--bg-primary)',
              border: '1px solid rgba(255, 100, 100, 0.3)',
              borderRadius: '12px',
              padding: '24px',
              marginBottom: '24px'
            }}>
              <h4 style={{
                fontSize: '16px',
                fontWeight: '700',
                color: '#ff6b6b',
                marginBottom: '16px',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>⚠️ The Problem</h4>
              {problems.map((problem, index) => {
                const Icon = problem.icon;
                return (
                  <div key={index} style={{
                    display: 'flex',
                    alignItems: 'start',
                    gap: '12px',
                    marginBottom: index < problems.length - 1 ? '12px' : '0'
                  }}>
                    <Icon size={18} color="#ff6b6b" style={{ marginTop: '2px', flexShrink: 0 }} />
                    <p style={{
                      fontSize: '14px',
                      color: 'var(--text-secondary)',
                      lineHeight: '1.5'
                    }}>{problem.text}</p>
                  </div>
                );
              })}
            </div>

            {/* The Solution */}
            <div style={{
              background: 'var(--accent-bg)',
              border: '1px solid var(--accent-primary)',
              borderRadius: '12px',
              padding: '24px',
              marginBottom: '24px'
            }}>
              <h4 style={{
                fontSize: '16px',
                fontWeight: '700',
                color: 'var(--accent-primary)',
                marginBottom: '12px',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>✓ THE <span style={{ textTransform: 'none', fontSize: '14px' }}>voqtive7</span> SOLUTION</h4>
              <p className="body-md" style={{
                color: 'var(--text-primary)',
                lineHeight: '1.8',
                marginBottom: 0
              }}>
                We don't just find you a lead; <strong style={{ color: 'var(--accent-primary)' }}>we talk to them</strong>. By combining Digital Marketing with our expert call center operations, you bridge the gap between "Interest" and "Income."
              </p>
            </div>

            {/* Global Operations Highlight */}
            <div style={{
              background: 'var(--bg-primary)',
              border: '1px solid rgba(218, 255, 1, 0.5)',
              borderRadius: '12px',
              padding: '20px 24px',
              marginBottom: '32px'
            }}>
              <p style={{
                fontSize: '15px',
                color: 'var(--text-secondary)',
                lineHeight: '1.7',
                margin: 0
              }}>
                Our global call center network spans <strong style={{ color: 'var(--accent-primary)' }}>India, Vietnam, and the Philippines</strong>, ensuring professional, multi-lingual, and 24/7 lead maturation for your business.
              </p>
            </div>

            {/* Speed to Lead Badge */}
            <div style={{
              background: 'var(--bg-primary)',
              border: '2px solid var(--accent-primary)',
              borderRadius: '12px',
              padding: '20px 24px',
              marginBottom: '32px',
              display: 'inline-block'
            }}>
              <div style={{
                fontSize: '14px',
                color: 'var(--text-muted)',
                marginBottom: '4px'
              }}>Industry Average: 2-48 hours</div>
              <div style={{
                fontSize: '32px',
                fontWeight: '900',
                color: 'var(--accent-primary)',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                &lt;5 Minutes
                <span style={{ fontSize: '16px', fontWeight: '600' }}>Speed to Lead</span>
              </div>
            </div>

            {/* Benefits Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '16px',
              marginBottom: '32px'
            }}>
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div key={index} style={{
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '12px',
                    padding: '16px'
                  }}>
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      background: 'var(--bg-tertiary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '12px',
                      color: 'var(--accent-primary)'
                    }}>
                      <Icon size={18} />
                    </div>
                    <h4 style={{
                      fontSize: '14px',
                      fontWeight: '600',
                      marginBottom: '4px',
                      color: 'var(--text-primary)'
                    }}>{benefit.title}</h4>
                    <p style={{
                      fontSize: '12px',
                      color: 'var(--text-muted)',
                      lineHeight: '1.4'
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
