import React, { useState } from 'react';
import { 
  Layers, 
  Target, 
  Users, 
  Phone, 
  Bot, 
  BarChart3, 
  Rocket,
  ChevronRight,
  Check
} from 'lucide-react';

const Services = () => {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      id: 1,
      icon: Layers,
      title: 'Growth Foundations',
      subtitle: 'Brand & Digital Presence',
      purpose: 'Make your business credible, discoverable, and conversion-ready.',
      highlights: [
        'Website & landing pages',
        'Web & mobile apps',
        'Brand messaging & SEO',
        'Performance-ready infrastructure'
      ],
      outcome: 'A strong digital foundation that converts traffic into leads.',
      color: 'var(--accent-primary)'
    },
    {
      id: 2,
      icon: Target,
      title: 'Demand & Lead Generation',
      subtitle: 'Inbound Engine',
      purpose: 'Create consistent inbound demand that fuels your pipeline.',
      highlights: [
        'Paid ads & social content',
        'Funnel optimisation',
        'Lead magnets & campaigns',
        'Email & WhatsApp outreach'
      ],
      outcome: 'Predictable lead flow.',
      color: 'var(--electric-blue)'
    },
    {
      id: 3,
      icon: Users,
      title: 'Conversion & Lead Nurturing',
      subtitle: 'Pipeline Acceleration',
      purpose: 'Turn leads into qualified opportunities faster.',
      highlights: [
        'CRM setup & lead scoring',
        'Automated follow-ups',
        'Sales pipelines',
        'AI qualification'
      ],
      outcome: 'Faster conversions and better-quality leads.',
      color: 'var(--accent-primary)'
    },
    {
      id: 4,
      icon: Phone,
      title: 'Call Centre & Sales Enablement',
      subtitle: 'Human Connection',
      purpose: 'Add human connection where automation stops.',
      highlights: [
        'Inbound/outbound calls',
        'Appointment booking',
        'Industry-specific scripts',
        'Offshore team support'
      ],
      outcome: 'No lead wasted.',
      color: 'var(--electric-blue)'
    },
    {
      id: 5,
      icon: Bot,
      title: 'Automation & AI Enablement',
      subtitle: 'Intelligent Scale',
      purpose: 'Scale operations without scaling costs.',
      highlights: [
        'Workflow automation',
        'AI chatbots & assistants',
        'Meeting notes & summaries',
        'AI-powered reporting'
      ],
      outcome: 'Smarter, faster operations.',
      color: 'var(--accent-primary)'
    },
    {
      id: 6,
      icon: BarChart3,
      title: 'Insights & Analytics',
      subtitle: 'Data-Driven Growth',
      purpose: 'Make growth measurable and repeatable.',
      highlights: [
        'Funnel & conversion tracking',
        'Call analytics',
        'Custom dashboards',
        'Continuous optimisation'
      ],
      outcome: 'Data-driven decisions.',
      color: 'var(--electric-blue)'
    },
    {
      id: 7,
      icon: Rocket,
      title: 'Growth Partnership',
      subtitle: 'Strategic Advisory',
      purpose: 'Act as an extension of your leadership team.',
      highlights: [
        'Growth strategy',
        'Go-to-market execution',
        'Revenue optimisation',
        'Ongoing advisory'
      ],
      outcome: 'Aligned, long-term growth.',
      color: 'var(--accent-primary)'
    }
  ];

  return (
    <section id="services" style={{
      padding: '100px 0',
      background: 'var(--bg-primary)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background accent */}
      <div style={{
        position: 'absolute',
        top: '20%',
        right: '-10%',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(218, 255, 1, 0.03) 0%, transparent 70%)',
        borderRadius: '50%'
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
            <Layers size={16} color="var(--accent-primary)" />
            <span style={{ 
              color: 'var(--accent-primary)', 
              fontSize: '14px',
              fontWeight: '600'
            }}>Our Services</span>
          </div>
          <h2 className="display-md" style={{ marginBottom: '16px' }}>
            End-to-End <span style={{ color: 'var(--accent-primary)' }}>Growth Partner</span>
          </h2>
          <p className="body-lg" style={{ maxWidth: '600px', margin: '0 auto' }}>
            Not an agency. A complete growth system built around your revenue goals.
          </p>
        </div>

        {/* Services Grid - Desktop */}
        <div className="services-desktop" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px',
          marginBottom: '40px'
        }}>
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                className="service-card"
                style={{
                  background: 'var(--bg-secondary)',
                  border: `1px solid ${activeService === index ? service.color : 'var(--border-subtle)'}`,
                  borderRadius: '16px',
                  padding: '32px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  overflow: 'hidden',
                  animation: `fade-in-up 0.5s ease-out ${index * 0.08}s backwards`
                }}
                onMouseEnter={() => setActiveService(index)}
              >
                {/* Hover glow effect */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '2px',
                  background: `linear-gradient(90deg, transparent, ${service.color}, transparent)`,
                  opacity: activeService === index ? 1 : 0,
                  transition: 'opacity 0.3s ease'
                }} />

                {/* Service Number & Icon */}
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
                    background: `${service.color}15`,
                    border: `1px solid ${service.color}40`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <IconComponent size={24} color={service.color} />
                  </div>
                  <span style={{
                    fontSize: '48px',
                    fontWeight: '900',
                    color: 'var(--bg-tertiary)',
                    lineHeight: 1
                  }}>{service.id}</span>
                </div>

                {/* Title & Subtitle */}
                <h3 style={{
                  fontSize: '20px',
                  fontWeight: '700',
                  color: 'var(--text-primary)',
                  marginBottom: '4px'
                }}>{service.title}</h3>
                <div style={{
                  fontSize: '13px',
                  color: service.color,
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  marginBottom: '12px'
                }}>{service.subtitle}</div>

                {/* Purpose */}
                <p style={{
                  fontSize: '14px',
                  color: 'var(--text-secondary)',
                  lineHeight: '1.5',
                  marginBottom: '20px'
                }}>{service.purpose}</p>

                {/* Highlights */}
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  marginBottom: '20px'
                }}>
                  {service.highlights.map((highlight, idx) => (
                    <div key={idx} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}>
                      <Check size={14} color={service.color} />
                      <span style={{
                        fontSize: '13px',
                        color: 'var(--text-muted)'
                      }}>{highlight}</span>
                    </div>
                  ))}
                </div>

                {/* Outcome */}
                <div style={{
                  padding: '12px 16px',
                  background: `${service.color}10`,
                  borderRadius: '8px',
                  borderLeft: `3px solid ${service.color}`
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    <ChevronRight size={16} color={service.color} />
                    <span style={{
                      fontSize: '13px',
                      fontWeight: '600',
                      color: 'var(--text-primary)'
                    }}>{service.outcome}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div style={{
          textAlign: 'center',
          marginTop: '48px'
        }}>
          <p style={{
            fontSize: '16px',
            color: 'var(--text-secondary)',
            marginBottom: '24px'
          }}>
            All 7 pillars work together as one integrated growth engine
          </p>
          <button 
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-primary"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            Build Your Growth Engine
            <Rocket size={18} />
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .service-card:hover {
          transform: translateY(-4px);
          border-color: var(--accent-primary) !important;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }

        @media (max-width: 768px) {
          .services-desktop {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Services;
