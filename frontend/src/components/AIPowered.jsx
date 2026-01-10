import React from 'react';
import { MessageSquare, Clock, Zap, BarChart } from 'lucide-react';

const AIPowered = () => {
  const features = [
    {
      icon: MessageSquare,
      title: '24/7 Lead Engagement',
      description: 'AI chatbots that never sleep, capturing and qualifying leads around the clock'
    },
    {
      icon: Clock,
      title: 'Instant Qualification',
      description: 'Automated lead scoring and routing based on behavior and responses'
    },
    {
      icon: Zap,
      title: 'Smart Automation',
      description: 'Intelligent workflows that nurture leads until they\'re sales-ready'
    },
    {
      icon: BarChart,
      title: 'Predictive Analytics',
      description: 'AI-powered insights that identify high-value opportunities'
    }
  ];

  return (
    <section id="ai-powered" style={{
      padding: '120px 0',
      background: 'var(--bg-primary)',
      position: 'relative'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '64px',
          alignItems: 'center'
        }} className="ai-powered-grid">
          {/* Left Image */}
          <div style={{ position: 'relative' }}>
            <div style={{
              borderRadius: '16px',
              overflow: 'hidden',
              border: '1px solid var(--border-subtle)',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)'
            }}>
              <img 
                src="https://images.unsplash.com/photo-1697577418970-95d99b5a55cf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlfGVufDB8fHx8MTc2Nzk5Nzc4NHww&ixlib=rb-4.1.0&q=85"
                alt="AI Technology"
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block'
                }}
              />
            </div>
            {/* Floating badge */}
            <div style={{
              position: 'absolute',
              top: '24px',
              left: '24px',
              background: 'rgba(17, 17, 19, 0.95)',
              backdropFilter: 'blur(12px)',
              border: '1px solid var(--accent-primary)',
              borderRadius: '12px',
              padding: '12px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <div style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: 'var(--accent-primary)',
                animation: 'pulse 2s infinite'
              }} />
              <span style={{
                fontSize: '14px',
                fontWeight: '600',
                color: 'var(--text-primary)'
              }}>AI Active</span>
            </div>
          </div>

          {/* Right Content */}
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
              }}>AI-Powered Growth</span>
            </div>
            
            <h2 className="display-md" style={{ marginBottom: '24px' }}>
              Intelligent Automation That <span style={{ color: 'var(--accent-primary)' }}>Never Stops Working</span>
            </h2>
            
            <p className="body-lg" style={{ marginBottom: '40px' }}>
              Our AI systems work tirelessly to capture, qualify, and nurture leads while you sleep. Combined with human expertise, it's the perfect growth engine.
            </p>

            {/* Features List */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '24px'
            }}>
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} style={{
                    display: 'flex',
                    gap: '16px',
                    alignItems: 'flex-start'
                  }}>
                    <div style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '12px',
                      background: 'var(--bg-secondary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--accent-primary)'
                    }}>
                      <Icon size={24} />
                    </div>
                    <div>
                      <h4 style={{
                        fontSize: '18px',
                        fontWeight: '600',
                        marginBottom: '8px',
                        color: 'var(--text-primary)'
                      }}>{feature.title}</h4>
                      <p style={{
                        fontSize: '16px',
                        color: 'var(--text-muted)',
                        lineHeight: '1.6'
                      }}>{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.2);
          }
        }
        @media (max-width: 768px) {
          .ai-powered-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
          .ai-powered-grid > div:first-child {
            order: 2;
          }
          .ai-powered-grid > div:last-child {
            order: 1;
          }
        }
      `}</style>
    </section>
  );
};

export default AIPowered;
