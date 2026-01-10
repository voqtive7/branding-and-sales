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
      padding: '120px 0',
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
            }}>The Complete Framework</span>
          </div>
          <h2 className="display-md" style={{ marginBottom: '16px' }}>
            The 7-Layer <span style={{ color: 'var(--accent-primary)' }}>Revenue Engine</span>
          </h2>
          <p className="body-lg" style={{ maxWidth: '700px', margin: '0 auto' }}>
            Our proven framework that transforms businesses into growth machines
          </p>
        </div>

        {/* Layer Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px'
        }}>
          {sevenLayers.map((layer, index) => {
            const Icon = iconMap[layer.icon];
            return (
              <div key={layer.id} className="feature-card" style={{
                animation: `fade-in-up 0.6s ease-out ${index * 0.1}s backwards`,
                padding: 0,
                overflow: 'hidden'
              }}>
                {/* Layer Image */}
                <div style={{
                  position: 'relative',
                  height: '180px',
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
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(180deg, transparent 0%, rgba(17, 17, 19, 0.9) 100%)'
                  }} />
                  
                  {/* Layer Number Badge */}
                  <div style={{
                    position: 'absolute',
                    top: '16px',
                    left: '16px',
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: 'rgba(218, 255, 1, 0.95)',
                    backdropFilter: 'blur(8px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--bg-primary)',
                    fontSize: '20px',
                    fontWeight: '900',
                    boxShadow: '0 4px 12px rgba(218, 255, 1, 0.3)'
                  }}>
                    {layer.id}
                  </div>

                  {/* Icon Badge */}
                  <div style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: 'rgba(26, 28, 30, 0.95)',
                    backdropFilter: 'blur(8px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--accent-primary)'
                  }}>
                    <Icon size={24} />
                  </div>
                </div>

                {/* Layer Content */}
                <div style={{ padding: '24px' }}>
                  <h3 className="h2" style={{ 
                    marginBottom: '8px',
                    color: 'var(--text-primary)',
                    fontSize: '20px'
                  }}>{layer.title}</h3>
                  <p style={{
                    color: 'var(--accent-primary)',
                    fontSize: '14px',
                    fontWeight: '600',
                    marginBottom: '12px'
                  }}>{layer.description}</p>
                  <p className="body-md" style={{
                    color: 'var(--text-muted)',
                    fontSize: '14px',
                    lineHeight: '1.6'
                  }}>{layer.details}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .layer-image {
          transition: transform 0.3s ease;
        }
        .feature-card:hover .layer-image {
          transform: scale(1.05);
        }
      `}</style>
    </section>
  );
};

export default SevenLayerFramework;
