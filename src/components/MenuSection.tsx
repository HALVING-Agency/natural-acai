import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

const UBER_EATS_URL = 'https://www.ubereats.com/es/store/natural-acai/dYFrF5P1QeqLjVTtI7o0Fg';

const MENU_ITEMS = [
  {
    name: 'Morango Bowl',
    description: 'Açai, granola, plátano, fresa, arándanos, crema de cacahuete, coco rallado',
    price: '10,20€',
    accent: '#7C3AED',
  },
  {
    name: 'Passion Fruit',
    description: 'Açai, crema de maracuyá, galleta, plátano, fresa, mango, gotas de chocolate',
    price: '10,20€',
    accent: '#D97706',
  },
  {
    name: 'Brasil Bowl',
    description: 'Açai, leche en polvo, granola, plátano, fresa, leche condensada, paçoca',
    price: '10,20€',
    accent: '#16A34A',
  },
  {
    name: 'Cacao Bowl',
    description: 'Açai, yogur natural, oreo, plátano, mango, crema de cacao, coco rallado',
    price: '10,20€',
    accent: '#78350F',
  },
  {
    name: 'Proteico Bowl',
    description: 'Açai, proteína vegetal, yogur natural, plátano, kiwi, pudin de chía',
    price: '10,20€',
    accent: '#0369A1',
  },
  {
    name: 'Organic Bowl',
    description: 'Açai, granola, plátano, fresa, mango, miel, coco rallado',
    price: '10,20€',
    accent: '#15803D',
  },
];

function MenuItem({
  name,
  description,
  price,
  accent,
}: {
  name: string;
  description: string;
  price: string;
  accent: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 20,
        overflow: 'hidden',
        transform: hovered ? 'translateY(-6px) scale(1.015)' : 'translateY(0) scale(1)',
        transition: 'transform 200ms ease, box-shadow 200ms ease',
        boxShadow: hovered ? `0 24px 48px rgba(0,0,0,0.35), 0 0 0 1px ${accent}44` : 'none',
        cursor: 'default',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Color band header */}
      <div
        style={{
          height: 88,
          background: `linear-gradient(135deg, ${accent}dd 0%, ${accent}66 100%)`,
          display: 'flex',
          alignItems: 'flex-end',
          padding: '14px 20px',
        }}
      >
        <span
          style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: 22,
            color: 'white',
            textTransform: 'uppercase',
            letterSpacing: '-0.01em',
            lineHeight: 1,
            textShadow: '0 2px 8px rgba(0,0,0,0.4)',
          }}
        >
          {name}
        </span>
      </div>

      {/* Card body */}
      <div style={{ padding: '16px 20px 20px' }}>
        <p
          style={{
            color: 'rgba(255,255,255,0.55)',
            fontSize: 13,
            lineHeight: 1.55,
            fontFamily: "'Inter', sans-serif",
            marginBottom: 18,
            minHeight: 60,
          }}
        >
          {description}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span
            style={{
              color: 'white',
              fontWeight: 700,
              fontSize: 18,
              fontFamily: "'Inter', sans-serif",
            }}
          >
            {price}
          </span>
          <a
            href={UBER_EATS_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              background: accent,
              color: 'white',
              fontFamily: "'Anton', sans-serif",
              fontSize: 13,
              fontWeight: 400,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              borderRadius: 100,
              padding: '7px 16px',
              transition: 'opacity 150ms',
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            PEDIR <ArrowRight size={12} strokeWidth={2.5} />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function MenuSection() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <section style={{ background: '#080f0a', padding: '80px 0 100px' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 56, padding: '0 24px' }}>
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
          Pídelo en Uber Eats
        </p>
        <h2
          style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: 'clamp(42px, 9vw, 88px)',
            color: 'white',
            lineHeight: 1,
            textTransform: 'uppercase',
            letterSpacing: '-0.02em',
            marginBottom: 32,
          }}
        >
          NUESTRA CARTA
        </h2>
        <a
          href={UBER_EATS_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: '#06C167',
            color: 'white',
            fontFamily: "'Anton', sans-serif",
            fontSize: 17,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            textDecoration: 'none',
            borderRadius: 100,
            padding: '13px 28px',
            transition: 'opacity 150ms',
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '0.88')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
        >
          VER MENÚ COMPLETO <ArrowRight size={18} strokeWidth={2.5} />
        </a>
      </div>

      {/* Grid */}
      <div
        style={{
          maxWidth: 1100,
          margin: '0 auto',
          padding: '0 24px',
          display: 'grid',
          gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
          gap: isMobile ? 12 : 20,
        }}
      >
        {MENU_ITEMS.map(item => (
          <MenuItem key={item.name} {...item} />
        ))}
      </div>
    </section>
  );
}
