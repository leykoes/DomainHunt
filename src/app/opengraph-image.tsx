import { ImageResponse } from 'next/og';

export const alt = 'DomainHunt - Fast & Powerful Domain Search';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 50%, #3b82f6 100%)',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        {/* Logo */}
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            marginBottom: '24px',
          }}
        >
          <span
            style={{
              fontSize: '96px',
              fontWeight: 'bold',
              color: '#93c5fd',
            }}
          >
            Domain
          </span>
          <span
            style={{
              fontSize: '96px',
              fontWeight: 'bold',
              color: 'white',
            }}
          >
            Hunt
          </span>
        </div>

        {/* Tagline */}
        <p
          style={{
            fontSize: '32px',
            color: '#bfdbfe',
            marginTop: '0',
            marginBottom: '48px',
          }}
        >
          Fast &amp; Powerful Domain Search
        </p>

        {/* Feature pills */}
        <div
          style={{
            display: 'flex',
            gap: '16px',
          }}
        >
          {['50+ TLDs', 'Real-time Pricing', 'Premium Detection', '8 Languages'].map(
            (feature) => (
              <div
                key={feature}
                style={{
                  padding: '12px 24px',
                  background: 'rgba(255, 255, 255, 0.15)',
                  borderRadius: '999px',
                  color: 'white',
                  fontSize: '20px',
                }}
              >
                {feature}
              </div>
            )
          )}
        </div>
      </div>
    ),
    { ...size }
  );
}
