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
                animation: `fade-in-up 0.6s ease-out ${index * 0.1}s backwards`
              }}>
                {/* Layer Number */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '20px'
                }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: 'var(--accent-bg)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-primary)',
                    fontSize: '20px',
                    fontWeight: '700'
                  }}>
                    {layer.id}
                  </div>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: 'var(--bg-tertiary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-primary)'
                  }}>
                    <Icon size={24} />
                  </div>
                </div>

                {/* Layer Content */}
                <h3 className="h2" style={{ 
                  marginBottom: '12px',
                  color: 'var(--text-primary)'
                }}>{layer.title}</h3>
                <p style={{
                  color: 'var(--accent-primary)',
                  fontSize: '16px',
                  fontWeight: '600',
                  marginBottom: '16px'
                }}>{layer.description}</p>
                <p className="body-md" style={{
                  color: 'var(--text-muted)'
                }}>{layer.details}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SevenLayerFramework;
