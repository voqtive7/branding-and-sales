import React, { useState } from 'react';
import { ArrowRight, Zap, Play, Pause } from 'lucide-react';
import { stats } from '../data/mockData';

const Hero = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = React.useRef(null);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleVideo = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  React.useEffect(() => {
    // Force play video on mount
    if (videoRef.current) {
      videoRef.current.play().catch(err => {
        console.log('Video autoplay prevented:', err);
      });
    }
  }, []);

  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      paddingTop: '100px',
      paddingBottom: '80px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated Background Gradient (Fallback) */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'radial-gradient(circle at 20% 50%, rgba(0, 157, 255, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(218, 255, 1, 0.1) 0%, transparent 50%)',
        animation: 'gradient-shift 15s ease infinite',
        zIndex: 0
      }} />
      
      {/* Hero Video Background */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        webkit-playsinline="true"
        x5-playsinline="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.5,
          zIndex: 1,
          filter: 'brightness(0.6) contrast(1.1)'
        }}
        onLoadedData={() => console.log('Video loaded')}
        onError={(e) => console.error('Video error:', e)}
      >
        <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" type="video/mp4" />
      </video>
      
      {/* Gradient Overlay */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(135deg, rgba(17, 17, 19, 0.65) 0%, rgba(26, 28, 30, 0.60) 100%)',
        zIndex: 2
      }} />

      {/* Video Control Button */}
      <button
        onClick={toggleVideo}
        style={{
          position: 'absolute',
          bottom: '40px',
          right: '40px',
          width: '48px',
          height: '48px',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          zIndex: 10,
          color: 'white'
        }}
        className="video-control"
      >
        {isPlaying ? <Pause size={20} /> : <Play size={20} />}
      </button>

      <style>{`
        .video-control:hover {
          background: rgba(255, 255, 255, 0.2);
          border-color: var(--accent-primary);
        }
      `}</style>
    </section>
  );
};

export default Hero;

      <div className="container" style={{ position: 'relative', zIndex: 3 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '48px',
          alignItems: 'center'
        }}>
          {/* Main Content */}
          <div className="animate-fade-in">
            {/* Badge */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'var(--accent-bg)',
              border: '1px solid var(--accent-primary)',
              borderRadius: '20px',
              padding: '8px 16px',
              marginBottom: '24px'
            }}>
              <Zap size={16} color="var(--accent-primary)" />
              <span style={{ 
                color: 'var(--accent-primary)', 
                fontSize: '14px',
                fontWeight: '600'
              }}>Growth-as-a-Service Partner</span>
            </div>

            {/* Headline */}
            <h1 className="display-lg" style={{
              marginBottom: '24px',
              color: 'var(--text-primary)'
            }}>
              We Design, Activate, and Scale <span style={{ color: 'var(--accent-primary)' }}>Revenue Engines</span>
            </h1>

            {/* Sub-headline */}
            <p className="body-lg" style={{
              marginBottom: '40px',
              maxWidth: '700px',
              fontSize: '22px',
              lineHeight: '1.5'
            }}>
              Precision Design. Human Connection. Accelerated Growth.
            </p>

            {/* CTA Buttons */}
            <div style={{
              display: 'flex',
              gap: '16px',
              flexWrap: 'wrap'
            }}>
              <button onClick={scrollToContact} className="btn-primary" style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                Book Your Growth Audit
                <ArrowRight size={20} />
              </button>
              <button onClick={() => {
                const element = document.getElementById('framework');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }} className="btn-outline">
                Explore Our Framework
              </button>
            </div>

            {/* Stats */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: '32px',
              marginTop: '64px',
              paddingTop: '48px',
              borderTop: '1px solid var(--border-subtle)'
            }}>
              {stats.map((stat, index) => (
                <div key={index}>
                  <div style={{
                    fontSize: '36px',
                    fontWeight: '700',
                    color: 'var(--accent-primary)',
                    marginBottom: '8px'
                  }}>{stat.value}</div>
                  <div style={{
                    fontSize: '14px',
                    color: 'var(--text-muted)'
                  }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Video Control Button */}
      <button
        onClick={toggleVideo}
        style={{
          position: 'absolute',
          bottom: '40px',
          right: '40px',
          width: '48px',
          height: '48px',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          zIndex: 100,
          color: 'white'
        }}
        className="video-control"
      >
        {isPlaying ? <Pause size={20} /> : <Play size={20} />}
      </button>

      <style>{`
        .video-control:hover {
          background: rgba(255, 255, 255, 0.2);
          border-color: var(--accent-primary);
        }
      `}</style>
    </section>
  );
};

export default Hero;
