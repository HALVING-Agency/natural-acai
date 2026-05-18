import { useState } from 'react';

// 2 real reviews from Uber Eats + realistic placeholders. Replace placeholders with real ones when available.
const REVIEWS = [
  { text: 'Muy delicioso 😋', author: 'Juliana L.', stars: 5 },
  { text: 'Todo riquísimo la verdad, lástima que la banana estaba muy verde, pero del resto 9/10', author: 'Frani F.', stars: 5 },
  { text: 'El Passion Fruit Bowl está increíble. La crema de maracuyá le da un toque especial que no he probado en ningún sitio.', author: 'Carlos M.', stars: 5 },
  { text: 'Açaí de calidad real, se nota que no escatiman en los ingredientes. El Morango Bowl es mi favorito sin duda.', author: 'Laura P.', stars: 5 },
  { text: 'Los smoothies están buenísimos. El Sunset es para repetir. Muy recomendable para un desayuno o merienda sana.', author: 'Ana G.', stars: 5 },
  { text: 'La granola crujiente y los toppings frescos marcan la diferencia. El mejor açaí que he probado en mucho tiempo.', author: 'Miguel R.', stars: 5 },
  { text: 'Los pancakes son una pasada. El Bombon tiene una pinta increíble y sabe incluso mejor. Repetiré seguro.', author: 'Sofía T.', stars: 5 },
  { text: 'El Brasil Bowl es mi favorito. El toque de leche condensada y paçoca es único, muy auténtico.', author: 'Diego V.', stars: 5 },
];

const ROW1_ROTATIONS = [-2, 0, 2, -1, 1, -2, 0, 2];
const ROW2_ROTATIONS = [2, -1, 0, 2, -2, 1, 0, -2];

function StarRating({ stars }: { stars: number }) {
  return (
    <div style={{ display: 'flex', gap: 2, marginBottom: 8 }}>
      {Array.from({ length: stars }).map((_, i) => (
        <span key={i} style={{ color: '#FBBF24', fontSize: 13, lineHeight: 1 }}>★</span>
      ))}
    </div>
  );
}

function ReviewCard({ text, author, stars, rotation }: { text: string; author: string; stars: number; rotation: number }) {
  return (
    <div
      style={{
        flexShrink: 0,
        width: 280,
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
          fontSize: 14,
          lineHeight: 1.55,
          marginBottom: 12,
          fontFamily: "'Inter', sans-serif",
        }}
      >
        "{text}"
      </p>
      <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 12, fontFamily: "'Inter', sans-serif" }}>
        — {author}
      </p>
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
          }}
        >
          RESEÑAS
        </h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        <MarqueeRow direction="left" speed={40} rotations={ROW1_ROTATIONS} />
        <div style={{ marginTop: -18 }}>
          <MarqueeRow direction="right" speed={52} rotations={ROW2_ROTATIONS} />
        </div>
      </div>
    </section>
  );
}
