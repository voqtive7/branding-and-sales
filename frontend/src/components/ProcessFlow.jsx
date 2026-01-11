import React from 'react';
import { TrendingUp } from 'lucide-react';

const ProcessFlow = () => {
  const stages = [
    { id: 1, label: 'Awareness', angle: 0, color: 'var(--accent-primary)' },
    { id: 2, label: 'Lead', angle: 51.43, color: 'var(--electric-blue)' },
    { id: 3, label: 'Conversation', angle: 102.86, color: 'var(--accent-primary)' },
    { id: 4, label: 'Conversion', angle: 154.29, color: 'var(--electric-blue)' },
    { id: 5, label: 'Retention', angle: 205.71, color: 'var(--accent-primary)' },
    { id: 6, label: 'Insight', angle: 257.14, color: 'var(--electric-blue)' },
    { id: 7, label: 'Scale', angle: 308.57, color: 'var(--accent-primary)' }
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
          marginBottom: '80px'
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
            The Continuous <span style={{ color: 'var(--accent-primary)' }}>Revenue Engine</span>
          </h2>
          <p className="body-lg" style={{ maxWidth: '700px', margin: '0 auto 48px' }}>
            Seven stages that fuel each other in a perpetual cycle of growth
          </p>

          {/* Brand Story - voqtive7 Explained */}
          <div style={{
            maxWidth: '900px',
            margin: '0 auto',
            background: 'var(--bg-secondary)',
            border: '2px solid var(--accent-primary)',
            borderRadius: '20px',
            padding: '48px',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Decorative glow */}
            <div style={{
              position: 'absolute',
              top: '-50%',
              right: '-20%',
              width: '400px',
              height: '400px',
              background: 'radial-gradient(circle, rgba(218, 255, 1, 0.1) 0%, transparent 70%)',
              borderRadius: '50%',
              filter: 'blur(40px)'
            }} />

            <div style={{ position: 'relative', zIndex: 2 }}>
              {/* Brand Formula */}
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '16px',
                marginBottom: '32px',
                flexWrap: 'wrap'
              }}>
                <div style={{
                  background: 'var(--bg-tertiary)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '12px',
                  padding: '16px 24px',
                  textAlign: 'center'
                }}>
                  <div style={{
                    fontSize: '28px',
                    fontWeight: '700',
                    color: 'var(--accent-primary)',
                    marginBottom: '4px'
                  }}>voice</div>
                  <div style={{
                    fontSize: '12px',
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '1px'
                  }}>Human Connection</div>
                </div>

                <div style={{
                  fontSize: '32px',
                  color: 'var(--accent-primary)',
                  fontWeight: '700'
                }}>+</div>

                <div style={{
                  background: 'var(--bg-tertiary)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '12px',
                  padding: '16px 24px',
                  textAlign: 'center'
                }}>
                  <div style={{
                    fontSize: '28px',
                    fontWeight: '700',
                    color: 'var(--electric-blue)',
                    marginBottom: '4px'
                  }}>active</div>
                  <div style={{
                    fontSize: '12px',
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '1px'
                  }}>Immediate Action</div>
                </div>

                <div style={{
                  fontSize: '32px',
                  color: 'var(--accent-primary)',
                  fontWeight: '700'
                }}>+</div>

                <div style={{
                  background: 'var(--bg-tertiary)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '12px',
                  padding: '16px 24px',
                  textAlign: 'center'
                }}>
                  <div style={{
                    fontSize: '28px',
                    fontWeight: '700',
                    color: 'var(--accent-primary)',
                    marginBottom: '4px'
                  }}>7</div>
                  <div style={{
                    fontSize: '12px',
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '1px'
                  }}>Layer Framework</div>
                </div>

                <div style={{
                  fontSize: '32px',
                  color: 'var(--text-muted)',
                  fontWeight: '300'
                }}>=</div>

                <div style={{
                  background: 'linear-gradient(135deg, var(--accent-primary) 0%, var(--electric-blue) 100%)',
                  borderRadius: '12px',
                  padding: '20px 32px',
                  textAlign: 'center',
                  boxShadow: '0 8px 32px rgba(218, 255, 1, 0.3)'
                }}>
                  <div style={{
                    fontSize: '36px',
                    fontWeight: '900',
                    color: 'var(--bg-primary)',
                    letterSpacing: '-1px'
                  }}>voqtive7</div>
                </div>
              </div>

              {/* Description */}
              <p style={{
                fontSize: '18px',
                lineHeight: '1.8',
                color: 'var(--text-secondary)',
                textAlign: 'center',
                marginBottom: '24px'
              }}>
                Our name tells our story: <strong style={{ color: 'var(--accent-primary)' }}>voice</strong> represents human connection, <strong style={{ color: 'var(--electric-blue)' }}>active</strong> means immediate action, and <strong style={{ color: 'var(--accent-primary)' }}>7</strong> embodies our complete framework that transforms leads into revenue.
              </p>

              {/* Proven Badge */}
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '32px',
                flexWrap: 'wrap'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'var(--accent-bg)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-primary)',
                    fontWeight: '700',
                    fontSize: '18px'
                  }}>✓</div>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Proven System</span>
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'var(--accent-bg)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-primary)',
                    fontWeight: '700',
                    fontSize: '18px'
                  }}>✓</div>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Results-Driven</span>
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'var(--accent-bg)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-primary)',
                    fontWeight: '700',
                    fontSize: '18px'
                  }}>✓</div>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Revenue Focused</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Circular Engine Visualization */}
        <div className="engine-container" style={{
          maxWidth: '600px',
          margin: '0 auto',
          position: 'relative',
          paddingTop: '40px',
          paddingBottom: '40px'
        }}>
          {/* Container for proper centering - responsive sizing */}
          <div className="engine-wrapper" style={{
            position: 'relative',
            width: '500px',
            height: '500px',
            margin: '0 auto'
          }}>
            {/* Engine Core - Absolutely centered */}
            <div className="engine-core" style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '140px',
              height: '140px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, rgba(218, 255, 1, 0.15) 0%, rgba(0, 157, 255, 0.15) 100%)',
              border: '2px solid var(--accent-primary)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 40px rgba(218, 255, 1, 0.3), inset 0 0 30px rgba(218, 255, 1, 0.1)',
              animation: 'pulse-glow 3s ease-in-out infinite',
              zIndex: 10
            }}>
              <div className="engine-core-text" style={{
                fontSize: '28px',
                fontWeight: '900',
                color: 'var(--accent-primary)',
                marginBottom: '2px',
                textShadow: '0 0 20px rgba(218, 255, 1, 0.5)',
                textAlign: 'center',
                lineHeight: '1'
              }}>voqtive7</div>
              <div style={{
                fontSize: '10px',
                color: 'var(--text-secondary)',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                fontWeight: '600'
              }}>ENGINE</div>
            </div>

            {/* Rotating ring */}
            <div className="rotating-ring" style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: '420px',
              height: '420px',
              transform: 'translate(-50%, -50%)',
              borderRadius: '50%',
              border: '2px dashed var(--border-primary)',
              animation: 'rotate-slow 60s linear infinite',
              opacity: 0.3
            }} />

            {/* Stage nodes on the circle */}
            {stages.map((stage, index) => {
              const radius = 200; // Reduced from 280
              const angleRad = (stage.angle * Math.PI) / 180;
              const x = radius * Math.cos(angleRad);
              const y = radius * Math.sin(angleRad);

              return (
                <div
                  key={stage.id}
                  className="stage-position"
                  data-index={index}
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    '--stage-x': `${x}px`,
                    '--stage-y': `${y}px`,
                    transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                    animation: `fade-in-up 0.6s ease-out ${index * 0.1}s backwards`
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
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: `0 0 15px ${stage.color}40`
                  }}
                  className="stage-node"
                  >
                    {/* Stage number */}
                    <div style={{
                      fontSize: '22px',
                      fontWeight: '900',
                      color: stage.color,
                      marginBottom: '1px'
                    }}>{stage.id}</div>
                    
                    {/* Stage label */}
                    <div style={{
                      fontSize: '9px',
                      fontWeight: '600',
                      color: 'var(--text-primary)',
                      textAlign: 'center',
                      lineHeight: '1.2',
                      padding: '0 4px'
                    }}>{stage.label}</div>

                    {/* Pulse ring */}
                    <div style={{
                      position: 'absolute',
                      inset: '-6px',
                      borderRadius: '50%',
                      border: `2px solid ${stage.color}`,
                      opacity: 0,
                      animation: `pulse-ring 2s ease-out ${index * 0.3}s infinite`
                    }} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom label */}
          <div style={{
            textAlign: 'center',
            marginTop: '24px'
          }}>
            <p style={{
              fontSize: '14px',
              color: 'var(--text-muted)',
              fontStyle: 'italic'
            }}>
              A perpetual cycle where each stage fuels the next, creating unstoppable momentum
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.5; transform: translate(-50%, -50%) scale(1.1); }
        }

        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 60px rgba(218, 255, 1, 0.3), inset 0 0 40px rgba(218, 255, 1, 0.1); }
          50% { box-shadow: 0 0 80px rgba(218, 255, 1, 0.5), inset 0 0 60px rgba(218, 255, 1, 0.2); }
        }

        @keyframes rotate-slow {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }

        @keyframes pulse-ring {
          0% { opacity: 0.6; transform: scale(1); }
          100% { opacity: 0; transform: scale(1.3); }
        }

        .stage-node:hover {
          transform: scale(1.1);
          box-shadow: 0 0 40px var(--accent-primary) !important;
        }

        /* Tablet view */
        @media (max-width: 768px) {
          .engine-wrapper {
            width: 340px !important;
            height: 340px !important;
          }
          .engine-core {
            width: 100px !important;
            height: 100px !important;
          }
          .engine-core-text {
            font-size: 18px !important;
          }
          .rotating-ring {
            width: 280px !important;
            height: 280px !important;
          }
          .stage-node {
            width: 58px !important;
            height: 58px !important;
          }
          .stage-node > div:first-child {
            font-size: 16px !important;
          }
          .stage-node > div:nth-child(2) {
            font-size: 7px !important;
          }
          .stage-position {
            transform: translate(calc(-50% + calc(var(--stage-x) * 0.68)), calc(-50% + calc(var(--stage-y) * 0.68))) !important;
          }
        }

        /* Mobile view */
        @media (max-width: 480px) {
          .engine-container {
            padding-top: 20px !important;
            padding-bottom: 20px !important;
          }
          .engine-wrapper {
            width: 280px !important;
            height: 280px !important;
          }
          .engine-core {
            width: 80px !important;
            height: 80px !important;
          }
          .engine-core-text {
            font-size: 14px !important;
          }
          .engine-core > div:last-child {
            font-size: 8px !important;
            letter-spacing: 1px !important;
          }
          .rotating-ring {
            width: 230px !important;
            height: 230px !important;
          }
          .stage-node {
            width: 48px !important;
            height: 48px !important;
          }
          .stage-node > div:first-child {
            font-size: 14px !important;
          }
          .stage-node > div:nth-child(2) {
            font-size: 6px !important;
            padding: 0 2px !important;
          }
          .stage-position {
            transform: translate(calc(-50% + calc(var(--stage-x) * 0.55)), calc(-50% + calc(var(--stage-y) * 0.55))) !important;
          }
        }
      `}</style>
    </section>
  );
};

export default ProcessFlow;
