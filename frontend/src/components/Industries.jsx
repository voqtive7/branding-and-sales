import React from 'react';
import { Building2, Briefcase, Heart, DollarSign, ArrowRight } from 'lucide-react';
import { industries } from '../data/mockData';

const iconMap = {
  Building2: Building2,
  Briefcase: Briefcase,
  Heart: Heart,
  DollarSign: DollarSign
};

const Industries = () => {
  return (
    <section id="industries" style={{
      padding: '120px 0',
      background: 'var(--bg-secondary)'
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
            }}>Industry Focus</span>
          </div>
          <h2 className="display-md" style={{ marginBottom: '16px' }}>
            Specialized for <span style={{ color: 'var(--accent-primary)' }}>High-Ticket Industries</span>
          </h2>
          <p className="body-lg" style={{ maxWidth: '700px', margin: '0 auto' }}>
            We understand the unique challenges of premium service businesses and complex sales cycles
          </p>
        </div>

        {/* Industry Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          marginBottom: '64px'
        }}>
          {industries.map((industry, index) => {
            const Icon = iconMap[industry.icon];
            return (
              <div key={industry.id} className="feature-card" style={{
                animation: `fade-in-up 0.6s ease-out ${index * 0.1}s backwards`,
                cursor: 'pointer'
              }}>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '12px',
                  background: 'var(--accent-bg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px',
                  color: 'var(--accent-primary)'
                }}>
                  <Icon size={28} />
                </div>
                <h3 className="h2" style={{ 
                  marginBottom: '12px',
                  color: 'var(--text-primary)'
                }}>{industry.name}</h3>
                <p className="body-md" style={{
                  color: 'var(--text-muted)',
                  marginBottom: '16px'
                }}>{industry.description}</p>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: 'var(--accent-primary)',
                  fontSize: '14px',
                  fontWeight: '600'
                }}>
                  Learn More
                  <ArrowRight size={16} />
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div style={{
          background: 'var(--bg-primary)',
          border: '1px solid var(--border-subtle)',
          borderRadius: '16px',
          padding: '48px',
          textAlign: 'center'
        }}>
          <h3 className="h1" style={{ marginBottom: '16px' }}>
            Don't See Your Industry?
          </h3>
          <p className="body-lg" style={{ marginBottom: '32px', maxWidth: '600px', margin: '0 auto 32px' }}>
            We've successfully scaled businesses across various sectors. Let's discuss how our framework applies to your specific needs.
          </p>
          <button onClick={() => {
            const element = document.getElementById('contact');
            if (element) element.scrollIntoView({ behavior: 'smooth' });
          }} className="btn-primary">
            Schedule a Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default Industries;
