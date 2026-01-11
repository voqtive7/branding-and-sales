import React from 'react';
import { Sparkles, Zap, Radio, Bot, Headphones, RefreshCw, TrendingUp } from 'lucide-react';
import { sevenLayers } from '../data/mockData';

const iconMap = {
  Sparkles: Sparkles,
  Zap: Zap,
  Radio: Radio,
  Bot: Bot,
  Headphones: Headphones,
  RefreshCw: RefreshCw,
  TrendingUp: TrendingUp
};

const SevenLayerFramework = () => {
  return (
    <section id="framework" style={{
      padding: '80px 0',
      background: 'var(--bg-primary)'
    }}>
      <div className="container">
        {/* Section Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '64px'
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
            <span style={{ 
              color: 'var(--accent-primary)', 
              fontSize: '14px',
              fontWeight: '600'
            }}>The Services Framework</span>
          </div>
          <h2 className="display-md" style={{ marginBottom: '16px' }}>
            The 7-Layer <span style={{ color: 'var(--accent-primary)' }}>Capability Stack</span>
          </h2>
          <p className="body-lg" style={{ maxWidth: '700px', margin: '0 auto 24px' }}>
            Each service layer compounds upon the last, building your complete revenue infrastructure
          </p>
          <p style={{
            fontSize: '15px',
            color: 'var(--text-muted)',
            fontStyle: 'italic',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            Unlike the circular <strong>Process</strong> (what happens), these are the <strong>Services</strong> (what we build)
          </p>
        </div>

        {/* Vertical Engine Stack */}
        <div style={{
          maxWidth: '900px',
          margin: '0 auto',
          position: 'relative'
        }}>
          {/* Central energy core line */}
          <div style={{
            position: 'absolute',
            left: '50%',
            top: '0',
            bottom: '0',
            width: '4px',
            background: 'linear-gradient(to bottom, var(--accent-primary), var(--electric-blue))',
            transform: 'translateX(-50%)',
            zIndex: 1,
            opacity: 0.3,
            boxShadow: '0 0 20px var(--accent-primary)'
          }} />

          {/* Energy particles flowing up */}
          <div style={{
            position: 'absolute',
            left: '50%',
            top: '100%',
            width: '2px',
            height: '50px',
            background: 'var(--accent-primary)',
            transform: 'translateX(-50%)',
            animation: 'energy-flow 2s ease-in-out infinite',
            zIndex: 2
          }} />

          {/* Layer Cards - Bottom to Top */}
          {sevenLayers.slice().reverse().map((layer, index) => {
            const Icon = iconMap[layer.icon];
            const reversedId = sevenLayers.length - index;
            
            return (
              <div key={layer.id} style={{
                position: 'relative',
                marginBottom: '32px',
                animation: `fade-in-up 0.6s ease-out ${index * 0.1}s backwards`
              }}>
                {/* Energy flow connector */}
                {index < sevenLayers.length - 1 && (
                  <div style={{
                    position: 'absolute',
                    left: '50%',
                    top: '-32px',
                    transform: 'translateX(-50%)',
                    width: '80px',
                    height: '32px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 2
                  }}>
                    <div style={{
                      fontSize: '32px',
                      color: 'var(--accent-primary)',
                      animation: 'pulse-arrow 2s ease-in-out infinite',
                      textShadow: '0 0 20px var(--accent-primary)'
                    }}>↑</div>
                  </div>
                )}

                <div className="feature-card" style={{
                  padding: 0,
                  overflow: 'hidden',
                  position: 'relative',
                  zIndex: 3,
                  background: 'var(--bg-secondary)',
                  border: '2px solid var(--border-subtle)',
                  transition: 'all 0.3s ease'
                }}>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '300px 1fr',
                    gap: 0
                  }} className="layer-grid">
                    {/* Left: Image */}
                    <div style={{
                      position: 'relative',
                      height: '200px',
                      overflow: 'hidden'
                    }}>
                      <img 
                        src={layer.image} 
                        alt={layer.title}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          transition: 'transform 0.3s ease'
                        }}
                        className="layer-image"
                      />
                      <div style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(90deg, transparent 0%, rgba(26, 28, 30, 0.95) 100%)'
                      }} />
                      
                      {/* Layer Number Badge */}
                      <div style={{
                        position: 'absolute',
                        top: '16px',
                        left: '16px',
                        width: '56px',
                        height: '56px',
                        borderRadius: '12px',
                        background: 'rgba(218, 255, 1, 0.95)',
                        backdropFilter: 'blur(8px)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 12px rgba(218, 255, 1, 0.4)'
                      }}>
                        <div style={{
                          fontSize: '10px',
                          color: 'var(--bg-primary)',
                          fontWeight: '600',
                          textTransform: 'uppercase',
                          letterSpacing: '1px'
                        }}>LAYER</div>
                        <div style={{
                          fontSize: '24px',
                          color: 'var(--bg-primary)',
                          fontWeight: '900',
                          lineHeight: '1'
                        }}>{reversedId}</div>
                      </div>
                    </div>

                    {/* Right: Content */}
                    <div style={{ 
                      padding: '32px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center'
                    }}>
                      {/* Icon */}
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

                      <h3 style={{ 
                        fontSize: '24px',
                        fontWeight: '700',
                        marginBottom: '8px',
                        color: 'var(--text-primary)'
                      }}>{layer.title}</h3>
                      
                      <p style={{
                        color: 'var(--accent-primary)',
                        fontSize: '14px',
                        fontWeight: '600',
                        marginBottom: '12px'
                      }}>{layer.description}</p>
                      
                      <p style={{
                        color: 'var(--text-muted)',
                        fontSize: '15px',
                        lineHeight: '1.6'
                      }}>{layer.details}</p>
                    </div>
                  </div>

                  {/* Energy glow on hover */}
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(90deg, transparent, rgba(218, 255, 1, 0.05), transparent)',
                    opacity: 0,
                    transition: 'opacity 0.3s ease',
                    pointerEvents: 'none'
                  }} className="layer-glow" />
                </div>
              </div>
            );
          })}

          {/* Bottom Foundation Label */}
          <div style={{
            textAlign: 'center',
            marginTop: '40px',
            padding: '24px',
            background: 'var(--bg-secondary)',
            border: '2px solid var(--accent-primary)',
            borderRadius: '12px'
          }}>
            <div style={{
              fontSize: '14px',
              color: 'var(--text-muted)',
              marginBottom: '8px',
              textTransform: 'uppercase',
              letterSpacing: '2px'
            }}>ENGINE OUTPUT</div>
            <div style={{
              fontSize: '32px',
              fontWeight: '900',
              background: 'linear-gradient(135deg, var(--accent-primary), var(--electric-blue))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>Accelerated Revenue Growth</div>
          </div>
        </div>
      </div>

      <style>{`
        .layer-image {
          transition: transform 0.3s ease;
        }
        
        .feature-card:hover {
          border-color: var(--accent-primary) !important;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4), 0 0 40px rgba(218, 255, 1, 0.2) !important;
          transform: translateX(8px);
        }
        
        .feature-card:hover .layer-image {
          transform: scale(1.05);
        }
        
        .feature-card:hover .layer-glow {
          opacity: 1 !important;
        }

        @keyframes energy-flow {
          0% { 
            top: 100%;
            opacity: 1;
            height: 50px;
          }
          100% { 
            top: -50px;
            opacity: 0;
            height: 100px;
          }
        }

        @keyframes pulse-arrow {
          0%, 100% { 
            transform: translateY(0);
            opacity: 0.6;
          }
          50% { 
            transform: translateY(-8px);
            opacity: 1;
          }
        }

        @media (max-width: 768px) {
          .layer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default SevenLayerFramework;
