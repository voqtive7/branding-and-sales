import React from 'react';
import { TrendingUp, ArrowRight } from 'lucide-react';

const ProcessFlow = () => {
  const stages = [
    { id: 1, label: 'Awareness', description: 'Capture attention', color: 'var(--accent-primary)' },
    { id: 2, label: 'Lead', description: 'Generate interest', color: 'var(--electric-blue)' },
    { id: 3, label: 'Conversation', description: 'Engage & qualify', color: 'var(--accent-primary)' },
    { id: 4, label: 'Conversion', description: 'Close the deal', color: 'var(--electric-blue)' },
    { id: 5, label: 'Retention', description: 'Keep & grow', color: 'var(--accent-primary)' },
    { id: 6, label: 'Insight', description: 'Learn & optimize', color: 'var(--electric-blue)' },
    { id: 7, label: 'Scale', description: 'Multiply success', color: 'var(--accent-primary)' }
  ];

  return (
    <section style={{
      padding: '80px 0',
      background: 'var(--bg-primary)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated background gradient */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '800px',
        height: '800px',
        background: 'radial-gradient(circle, rgba(218, 255, 1, 0.05) 0%, transparent 70%)',
        animation: 'pulse-slow 8s ease-in-out infinite'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        {/* Section Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '60px'
        }}>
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
            <TrendingUp size={16} color="var(--accent-primary)" />
            <span style={{ 
              color: 'var(--accent-primary)', 
              fontSize: '14px',
              fontWeight: '600'
            }}>Our Process</span>
          </div>
          <h2 className="display-md" style={{ marginBottom: '16px' }}>
            The <span style={{ color: 'var(--accent-primary)' }}>7-Stage</span> Revenue Engine
          </h2>
          <p className="body-lg" style={{ maxWidth: '600px', margin: '0 auto' }}>
            A continuous cycle that transforms awareness into scalable growth
          </p>
        </div>

        {/* Linear Process Flow */}
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          position: 'relative'
        }}>
          {/* Desktop: Horizontal Flow */}
          <div className="process-desktop" style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'relative'
          }}>
            {/* Connecting line */}
            <div style={{
              position: 'absolute',
              top: '40px',
              left: '60px',
              right: '60px',
              height: '2px',
              background: 'linear-gradient(90deg, var(--accent-primary) 0%, var(--electric-blue) 50%, var(--accent-primary) 100%)',
              opacity: 0.3,
              zIndex: 0
            }} />

            {stages.map((stage, index) => (
              <div
                key={stage.id}
                className="process-stage"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  position: 'relative',
                  zIndex: 1,
                  animation: `fade-in-up 0.5s ease-out ${index * 0.1}s backwards`
                }}
              >
                {/* Stage Circle */}
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: 'var(--bg-secondary)',
                  border: `2px solid ${stage.color}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px',
                  position: 'relative',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: `0 0 20px ${stage.color}30`
                }}
                className="stage-circle"
                >
                  <span style={{
                    fontSize: '28px',
                    fontWeight: '900',
                    color: stage.color
                  }}>{stage.id}</span>
                  
                  {/* Pulse effect */}
                  <div style={{
                    position: 'absolute',
                    inset: '-4px',
                    borderRadius: '50%',
                    border: `2px solid ${stage.color}`,
                    opacity: 0,
                    animation: `pulse-ring 2.5s ease-out ${index * 0.3}s infinite`
                  }} />
                </div>

                {/* Stage Label */}
                <div style={{
                  textAlign: 'center'
                }}>
                  <div style={{
                    fontSize: '14px',
                    fontWeight: '700',
                    color: 'var(--text-primary)',
                    marginBottom: '4px'
                  }}>{stage.label}</div>
                  <div style={{
                    fontSize: '12px',
                    color: 'var(--text-muted)'
                  }}>{stage.description}</div>
                </div>

                {/* Arrow between stages (not on last) */}
                {index < stages.length - 1 && (
                  <div className="stage-arrow" style={{
                    position: 'absolute',
                    top: '36px',
                    right: '-24px',
                    color: 'var(--accent-primary)',
                    opacity: 0.6
                  }}>
                    <ArrowRight size={16} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile: Vertical Flow */}
          <div className="process-mobile" style={{
            display: 'none',
            flexDirection: 'column',
            gap: '0',
            position: 'relative'
          }}>
            {/* Vertical connecting line */}
            <div style={{
              position: 'absolute',
              top: '40px',
              bottom: '40px',
              left: '39px',
              width: '2px',
              background: 'linear-gradient(180deg, var(--accent-primary) 0%, var(--electric-blue) 50%, var(--accent-primary) 100%)',
              opacity: 0.3,
              zIndex: 0
            }} />

            {stages.map((stage, index) => (
              <div
                key={stage.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                  padding: '16px 0',
                  position: 'relative',
                  zIndex: 1,
                  animation: `fade-in-up 0.5s ease-out ${index * 0.1}s backwards`
                }}
              >
                {/* Stage Circle */}
                <div style={{
                  width: '60px',
                  height: '60px',
                  minWidth: '60px',
                  borderRadius: '50%',
                  background: 'var(--bg-secondary)',
                  border: `2px solid ${stage.color}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: `0 0 15px ${stage.color}30`
                }}>
                  <span style={{
                    fontSize: '22px',
                    fontWeight: '900',
                    color: stage.color
                  }}>{stage.id}</span>
                </div>

                {/* Stage Info */}
                <div>
                  <div style={{
                    fontSize: '16px',
                    fontWeight: '700',
                    color: 'var(--text-primary)',
                    marginBottom: '2px'
                  }}>{stage.label}</div>
                  <div style={{
                    fontSize: '13px',
                    color: 'var(--text-muted)'
                  }}>{stage.description}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Cycle indicator */}
          <div style={{
            textAlign: 'center',
            marginTop: '48px',
            padding: '20px',
            background: 'var(--bg-secondary)',
            borderRadius: '12px',
            border: '1px solid var(--border-subtle)',
            maxWidth: '500px',
            margin: '48px auto 0'
          }}>
            <p style={{
              fontSize: '14px',
              color: 'var(--text-secondary)',
              margin: 0
            }}>
              <span style={{ color: 'var(--accent-primary)', fontWeight: '600' }}>Scale</span> feeds back into <span style={{ color: 'var(--accent-primary)', fontWeight: '600' }}>Awareness</span> — creating a perpetual growth engine
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.5; transform: translate(-50%, -50%) scale(1.1); }
        }

        @keyframes pulse-ring {
          0% { opacity: 0.5; transform: scale(1); }
          100% { opacity: 0; transform: scale(1.4); }
        }

        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .stage-circle:hover {
          transform: scale(1.1);
          box-shadow: 0 0 30px var(--accent-primary) !important;
        }

        /* Desktop view */
        @media (min-width: 769px) {
          .process-desktop {
            display: flex !important;
          }
          .process-mobile {
            display: none !important;
          }
          .stage-arrow {
            display: block;
          }
        }

        /* Tablet/Mobile view */
        @media (max-width: 768px) {
          .process-desktop {
            display: none !important;
          }
          .process-mobile {
            display: flex !important;
          }
        }
      `}</style>
    </section>
  );
};

export default ProcessFlow;
