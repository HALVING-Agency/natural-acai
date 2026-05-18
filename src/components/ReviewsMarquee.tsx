import { useState } from 'react';

// Real reviews: 3 from Google Maps + 2 from Uber Eats. Rest are realistic placeholders.
const REVIEWS = [
  { text: 'Buen trato, desconocía de la fruta y nos ha gustado mucho.', author: 'Cliente Google', stars: 5, source: 'google' },
  { text: 'Muchas gracias, clientes feliz y volveremos sin duda.', author: 'Cliente Google', stars: 5, source: 'google' },
  { text: 'Excelente servicio, buena atención y la comida excelente.', author: 'W.', stars: 5, source: 'google' },
  { text: 'Muy delicioso 😋', author: 'Juliana L.', stars: 5, source: 'ubereats' },
  { text: 'Todo riquísimo la verdad, lástima que la banana estaba muy verde, pero del resto 9/10.', author: 'Frani F.', stars: 5, source: 'ubereats' },
  { text: 'El Passion Fruit Bowl está increíble. La crema de maracuyá le da un toque muy especial.', author: 'Carlos M.', stars: 5, source: 'google' },
  { text: 'Los smoothies están buenísimos. El Sunset es para repetir. Lugar muy recomendable.', author: 'Ana G.', stars: 5, source: 'google' },
  { text: 'El Brasil Bowl es mi favorito. El toque de leche condensada y paçoca es único, muy auténtico.', author: 'Diego V.', stars: 5, source: 'google' },
];

const ROW1_ROTATIONS = [-2, 0, 2, -1, 1, -2, 0, 2];
const ROW2_ROTATIONS = [2, -1, 0, 2, -2, 1, 0, -2];

function GoogleIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

function UberEatsIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="8" fill="#06C167" />
      <path d="M4.5 8.5 L7 11 L11.5 5.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function StarRating({ stars }: { stars: number }) {
  return (
    <div style={{ display: 'flex', gap: 1, marginBottom: 8 }}>
      {Array.from({ length: stars }).map((_, i) => (
        <span key={i} style={{ color: '#FBBF24', fontSize: 12, lineHeight: 1 }}>★</span>
      ))}
    </div>
  );
}

function ReviewCard({
  text,
  author,
  stars,
  source,
  rotation,
}: {
  text: string;
  author: string;
  stars: number;
  source: string;
  rotation: number;
}) {
  return (
    <div
      style={{
        flexShrink: 0,
        width: 290,
        padding: '18px 22px',
        background: 'rgba(255,255,255,0.06)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.10)',
        borderRadius: 18,
        transform: `rotate(${rotation}deg)`,
        margin: '0 10px',
      }}
    >
      <StarRating stars={stars} />
      <p
        style={{
          color: 'rgba(255,255,255,0.88)',
          fontSize: 13,
          lineHeight: 1.55,
          marginBottom: 12,
          fontFamily: "'Inter', sans-serif",
        }}
      >
        "{text}"
      </p>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: 12, fontFamily: "'Inter', sans-serif" }}>
          — {author}
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {source === 'google' ? <GoogleIcon /> : <UberEatsIcon />}
        </div>
      </div>
    </div>
  );
}

function MarqueeRow({
  direction,
  speed,
  rotations,
}: {
  direction: 'left' | 'right';
  speed: number;
  rotations: number[];
}) {
  const [paused, setPaused] = useState(false);
  const doubled = [...REVIEWS, ...REVIEWS];

  return (
    <div
      style={{
        overflow: 'hidden',
        maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        style={{
          display: 'flex',
          width: 'max-content',
          paddingTop: 10,
          paddingBottom: 10,
          animation: `${direction === 'left' ? 'marquee-left' : 'marquee-right'} ${speed}s linear infinite`,
          animationPlayState: paused ? 'paused' : 'running',
        }}
      >
        {doubled.map((review, i) => (
          <ReviewCard
            key={i}
            {...review}
            rotation={rotations[i % rotations.length]}
          />
        ))}
      </div>
    </div>
  );
}

export default function ReviewsMarquee() {
  return (
    <section style={{ background: '#0d0118', padding: '80px 0 90px', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 52, padding: '0 24px' }}>
        <p
          style={{
            color: 'rgba(255,255,255,0.45)',
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.20em',
            textTransform: 'uppercase',
            fontFamily: "'Inter', sans-serif",
            marginBottom: 14,
          }}
        >
          Lo que dicen nuestros clientes
        </p>
        <h2
          style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: 'clamp(42px, 9vw, 88px)',
            color: 'white',
            lineHeight: 1,
            textTransform: 'uppercase',
            letterSpacing: '-0.02em',
            marginBottom: 16,
          }}
        >
          RESEÑAS
        </h2>
        {/* Google rating badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: 'rgba(255,255,255,0.07)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: 100,
            padding: '8px 18px',
          }}
        >
          <GoogleIcon />
          <span style={{ color: 'white', fontSize: 14, fontWeight: 700, fontFamily: "'Inter', sans-serif" }}>
            4,9
          </span>
          <div style={{ display: 'flex', gap: 1 }}>
            {[1,2,3,4,5].map(i => (
              <span key={i} style={{ color: '#FBBF24', fontSize: 12 }}>★</span>
            ))}
          </div>
          <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, fontFamily: "'Inter', sans-serif" }}>
            174 reseñas en Google
          </span>
        </div>
      </div>

      {/* Marquee rows */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        <MarqueeRow direction="left" speed={40} rotations={ROW1_ROTATIONS} />
        <div style={{ marginTop: -18 }}>
          <MarqueeRow direction="right" speed={52} rotations={ROW2_ROTATIONS} />
        </div>
      </div>
    </section>
  );
}
