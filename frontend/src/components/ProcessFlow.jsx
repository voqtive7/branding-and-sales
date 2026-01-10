import React from 'react';
import { ArrowRight, TrendingUp } from 'lucide-react';

const ProcessFlow = () => {
  const stages = [
    { id: 1, label: 'Awareness', description: 'Multi-channel visibility' },
    { id: 2, label: 'Lead', description: 'AI-powered capture' },
    { id: 3, label: 'Conversation', description: 'Human engagement' },
    { id: 4, label: 'Conversion', description: 'Deal closure' },
    { id: 5, label: 'Retention', description: 'Automated nurture' },
    { id: 6, label: 'Insight', description: 'Data-driven decisions' },
    { id: 7, label: 'Scale', description: 'Revenue multiplication' }
  ];

  return (
    <section style={{
      padding: '120px 0',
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
            From Brand Discovery to <span style={{ color: 'var(--accent-primary)' }}>Revenue Scale</span>
          </h2>
          <p className="body-lg" style={{ maxWidth: '700px', margin: '0 auto 48px' }}>
            We don't just deliver files. We deliver outcomes and revenue growth through our proven systematic approach.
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
                  <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Proven Framework</span>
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
                  <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Game-Changing</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Process Flow */}
        <div style={{
          position: 'relative',
          maxWidth: '1100px',
          margin: '0 auto'
        }}>
          {/* Desktop Flow */}
          <div className="desktop-flow" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, 1fr)',
            gap: '16px',
            position: 'relative'
          }}>
            {/* Connecting Line */}
            <div style={{
              position: 'absolute',
              top: '40px',
              left: '8%',
              right: '8%',
              height: '2px',
              background: 'linear-gradient(90deg, var(--accent-primary), var(--electric-blue))',
              zIndex: 0
            }}>
              <div style={{
                position: 'absolute',
                top: '-3px',
                left: 0,
                width: '8px',
                height: '8px',
                background: 'var(--accent-primary)',
                borderRadius: '50%',
                animation: 'flow-animation 3s ease-in-out infinite'
              }} />
            </div>

            {stages.map((stage, index) => (
              <div key={stage.id} style={{
                position: 'relative',
                zIndex: 1,
                animation: `fade-in-up 0.6s ease-out ${index * 0.15}s backwards`
              }}>
                {/* Stage Circle */}
                <div style={{
                  width: '80px',
                  height: '80px',
                  margin: '0 auto 16px',
                  borderRadius: '50%',
                  background: 'var(--bg-secondary)',
                  border: '3px solid var(--accent-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  fontWeight: '700',
                  color: 'var(--accent-primary)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  position: 'relative',
                  boxShadow: '0 0 20px rgba(218, 255, 1, 0.2)'
                }} className="stage-circle">
                  {stage.id}
                  
                  {/* Pulse effect */}
                  <div style={{
                    position: 'absolute',
                    inset: '-8px',
                    borderRadius: '50%',
                    border: '2px solid var(--accent-primary)',
                    opacity: 0,
                    animation: `pulse-ring 2s ease-out ${index * 0.3}s infinite`
                  }} />
                </div>

                {/* Stage Label */}
                <div style={{
                  textAlign: 'center'
                }}>
                  <h4 style={{
                    fontSize: '16px',
                    fontWeight: '600',
                    color: 'var(--text-primary)',
                    marginBottom: '4px'
                  }}>{stage.label}</h4>
                  <p style={{
                    fontSize: '12px',
                    color: 'var(--text-muted)',
                    lineHeight: '1.4'
                  }}>{stage.description}</p>
                </div>

                {/* Arrow between stages */}
                {index < stages.length - 1 && (
                  <div style={{
                    position: 'absolute',
                    top: '35px',
                    right: '-20px',
                    color: 'var(--accent-primary)',
                    opacity: 0.6
                  }}>
                    <ArrowRight size={24} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Flow */}
          <div className="mobile-flow" style={{
            display: 'none',
            flexDirection: 'column',
            gap: '24px'
          }}>
            {stages.map((stage, index) => (
              <div key={stage.id} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                animation: `fade-in-up 0.6s ease-out ${index * 0.1}s backwards`
              }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  flexShrink: 0,
                  borderRadius: '50%',
                  background: 'var(--bg-secondary)',
                  border: '3px solid var(--accent-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                  fontWeight: '700',
                  color: 'var(--accent-primary)',
                  boxShadow: '0 0 20px rgba(218, 255, 1, 0.2)'
                }}>
                  {stage.id}
                </div>
                <div style={{ flex: 1 }}>
                  <h4 style={{
                    fontSize: '18px',
                    fontWeight: '600',
                    color: 'var(--text-primary)',
                    marginBottom: '4px'
                  }}>{stage.label}</h4>
                  <p style={{
                    fontSize: '14px',
                    color: 'var(--text-muted)'
                  }}>{stage.description}</p>
                </div>
                {index < stages.length - 1 && (
                  <div style={{
                    width: '100%',
                    marginLeft: '32px',
                    height: '32px',
                    borderLeft: '2px solid var(--accent-primary)',
                    opacity: 0.3
                  }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.5; transform: translate(-50%, -50%) scale(1.1); }
        }

        @keyframes flow-animation {
          0% { left: 0; }
          100% { left: 100%; }
        }

        @keyframes pulse-ring {
          0% { opacity: 0.6; transform: scale(1); }
          100% { opacity: 0; transform: scale(1.5); }
        }

        .stage-circle:hover {
          transform: scale(1.1);
          box-shadow: 0 0 30px rgba(218, 255, 1, 0.4) !important;
        }

        @media (max-width: 1024px) {
          .desktop-flow {
            display: none !important;
          }
          .mobile-flow {
            display: flex !important;
          }
        }
      `}</style>
    </section>
  );
};

export default ProcessFlow;
