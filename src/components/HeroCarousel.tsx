import { useEffect, useState, useCallback, useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const UBER_EATS_URL =
  'https://www.ubereats.com/es/store/natural-acai/dYFrF5P1QeqLjVTtI7o0Fg';

const AUTO_PLAY_MS = 3500;
const ANIM_MS = 650;

const GRAIN_SVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23noise)' opacity='0.08'/%3E%3C/svg%3E")`;

const N = 3;

const ITEMS = [
  { src: '/images/acai-1.png', bg: '#5B21B6' },
  { src: '/images/acai-2.png', bg: '#14532D' },
  { src: '/images/acai-3.png', bg: '#6D28D9' },
];

type Role = 'center' | 'left' | 'right';

function getRoleStyle(role: Role, isMobile: boolean): React.CSSProperties {
  const transition = `transform ${ANIM_MS}ms cubic-bezier(0.4,0,0.2,1), filter ${ANIM_MS}ms cubic-bezier(0.4,0,0.2,1), opacity ${ANIM_MS}ms cubic-bezier(0.4,0,0.2,1), left ${ANIM_MS}ms cubic-bezier(0.4,0,0.2,1)`;
  switch (role) {
    case 'center':
      return {
        left: '50%',
        transform: `translateX(-50%) scale(${isMobile ? 1.25 : 1.68})`,
        filter: 'none',
        opacity: 1,
        zIndex: 20,
        height: isMobile ? '60%' : '92%',
        bottom: isMobile ? '22%' : '0',
        transition,
        willChange: 'transform, filter, opacity',
      };
    case 'left':
      return {
        left: isMobile ? '20%' : '30%',
        transform: 'translateX(-50%) scale(1)',
        filter: 'blur(2px)',
        opacity: 0.85,
        zIndex: 10,
        height: isMobile ? '16%' : '28%',
        bottom: isMobile ? '32%' : '12%',
        transition,
        willChange: 'transform, filter, opacity',
      };
    case 'right':
      return {
        left: isMobile ? '80%' : '70%',
        transform: 'translateX(-50%) scale(1)',
        filter: 'blur(2px)',
        opacity: 0.85,
        zIndex: 10,
        height: isMobile ? '16%' : '28%',
        bottom: isMobile ? '32%' : '12%',
        transition,
        willChange: 'transform, filter, opacity',
      };
  }
}

function UberEatsBadge({ small }: { small?: boolean }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: small ? 6 : 8,
        background: 'rgba(0,0,0,0.30)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        borderRadius: 100,
        padding: small ? '4px 10px' : '6px 14px',
        border: '1px solid rgba(255,255,255,0.18)',
      }}
    >
      {/* Uber Eats green dot */}
      <svg width={small ? 12 : 16} height={small ? 12 : 16} viewBox="0 0 16 16" fill="none">
        <circle cx="8" cy="8" r="8" fill="#06C167" />
        <path d="M4.5 8.5 L7 11 L11.5 5.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span
        style={{
          color: 'white',
          fontSize: small ? 10 : 12,
          fontWeight: 700,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          fontFamily: "'Inter', sans-serif",
        }}
      >
        Uber Eats
      </span>
    </div>
  );
}

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640);
  const isAnimatingRef = useRef(false);
  // Incrementing this resets the auto-play interval
  const [autoPlayTick, setAutoPlayTick] = useState(0);

  useEffect(() => {
    ITEMS.forEach(({ src }) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const navigate = useCallback((dir: 'next' | 'prev') => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setActiveIndex(prev =>
      dir === 'next' ? (prev + 1) % N : (prev + N - 1) % N
    );
    setTimeout(() => { isAnimatingRef.current = false; }, ANIM_MS);
  }, []);

  // Auto-play — resets whenever autoPlayTick changes (manual click)
  useEffect(() => {
    const id = setInterval(() => navigate('next'), AUTO_PLAY_MS);
    return () => clearInterval(id);
  }, [navigate, autoPlayTick]);

  const handleManualNav = (dir: 'next' | 'prev') => {
    navigate(dir);
    setAutoPlayTick(t => t + 1);
  };

  const center = activeIndex;
  const left = (activeIndex + N - 1) % N;
  const roleOf = (index: number): Role => {
    if (index === center) return 'center';
    if (index === left) return 'left';
    return 'right';
  };

  return (
    <div
      style={{
        backgroundColor: ITEMS[activeIndex].bg,
        transition: `background-color ${ANIM_MS}ms cubic-bezier(0.4,0,0.2,1)`,
        fontFamily: "'Inter', sans-serif",
      }}
      className="relative w-full overflow-hidden"
    >
      <div className="relative w-full" style={{ height: '100vh', overflow: 'hidden' }}>

        {/* Grain overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            zIndex: 50,
            backgroundImage: GRAIN_SVG,
            backgroundSize: '200px 200px',
            backgroundRepeat: 'repeat',
            opacity: 0.4,
          }}
        />

        {/* Ghost text */}
        <div
          className="absolute inset-x-0 flex items-center justify-center pointer-events-none select-none"
          style={{ zIndex: 2, top: '18%' }}
        >
          <span
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: 'clamp(90px, 28vw, 380px)',
              fontWeight: 900,
              color: 'white',
              opacity: 1,
              lineHeight: 1,
              textTransform: 'uppercase',
              letterSpacing: '-0.02em',
              whiteSpace: 'nowrap',
            }}
          >
            AÇAI
          </span>
        </div>

        {/* Top-left brand label */}
        <div style={{ position: 'absolute', top: 24, left: isMobile ? 16 : 32, zIndex: 60 }}>
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              color: 'white',
              opacity: 0.9,
              letterSpacing: '0.18em',
            }}
          >
            NATURAL AÇAI
          </span>
        </div>

        {/* Carousel */}
        <div className="absolute inset-0" style={{ zIndex: 3 }}>
          {ITEMS.map((item, index) => (
            <div
              key={index}
              style={{
                position: 'absolute',
                aspectRatio: '0.6 / 1',
                ...getRoleStyle(roleOf(index), isMobile),
              }}
            >
              <img
                src={item.src}
                alt={`Natural Açaí producto ${index + 1}`}
                draggable={false}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  objectPosition: 'bottom center',
                }}
              />
            </div>
          ))}
        </div>

        {isMobile ? (
          /* ── MOBILE bottom bar ── */
          <div
            style={{
              position: 'absolute',
              zIndex: 60,
              bottom: 20,
              left: 16,
              right: 16,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            {/* Left: copy + arrows */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.02em', fontSize: '0.82rem', color: 'white', opacity: 0.95, marginBottom: 4, lineHeight: 1.3 }}>
                NATURAL AÇAÍ<br />SABOR TROPICAL
              </p>
              <p style={{ fontSize: '0.68rem', color: 'white', opacity: 0.8, lineHeight: 1.5, marginBottom: 10 }}>
                ¿Quieres comer saludable sin renunciar al sabor? Donde el sabor y la nutrición se unen.
              </p>
              <div style={{ display: 'flex', gap: 8 }}>
                {(['prev', 'next'] as const).map(dir => (
                  <button
                    key={dir}
                    onClick={() => handleManualNav(dir)}
                    style={{ width: 40, height: 40, borderRadius: '50%', background: 'transparent', border: '2px solid white', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                  >
                    {dir === 'prev' ? <ArrowLeft size={18} strokeWidth={2.25} /> : <ArrowRight size={18} strokeWidth={2.25} />}
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Uber Eats badge + PEDIR AHORA */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8, flexShrink: 0 }}>
              <UberEatsBadge small />
              <a
                href={UBER_EATS_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'white', color: ITEMS[activeIndex].bg, fontFamily: "'Anton', sans-serif", fontSize: 14, fontWeight: 400, letterSpacing: '0.02em', textTransform: 'uppercase', textDecoration: 'none', borderRadius: 100, padding: '8px 16px', transition: `color ${ANIM_MS}ms cubic-bezier(0.4,0,0.2,1)`, whiteSpace: 'nowrap' }}
              >
                PEDIR AHORA <ArrowRight size={14} strokeWidth={2.5} />
              </a>
            </div>
          </div>
        ) : (
          <>
            {/* ── DESKTOP bottom-left: copy + arrows ── */}
            <div style={{ position: 'absolute', zIndex: 60, bottom: 80, left: 96, maxWidth: 320 }}>
              <p style={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.02em', fontSize: '1.375rem', color: 'white', opacity: 0.95, marginBottom: '0.75rem' }}>
                NATURAL AÇAÍ — SABOR TROPICAL
              </p>
              <p style={{ fontSize: '0.875rem', color: 'white', opacity: 0.85, lineHeight: 1.6, marginBottom: '1.25rem' }}>
                ¿Quieres comer saludable sin renunciar al sabor? Ven y descubre Natural Açaí, donde el sabor y la nutrición se unen.
              </p>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                {(['prev', 'next'] as const).map(dir => (
                  <button
                    key={dir}
                    onClick={() => handleManualNav(dir)}
                    style={{ width: 64, height: 64, borderRadius: '50%', background: 'transparent', border: '2px solid white', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'transform 150ms, background-color 150ms' }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.08)'; e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.12)'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.backgroundColor = 'transparent'; }}
                  >
                    {dir === 'prev' ? <ArrowLeft size={26} strokeWidth={2.25} /> : <ArrowRight size={26} strokeWidth={2.25} />}
                  </button>
                ))}
              </div>
            </div>

            {/* ── DESKTOP bottom-right: Uber Eats + CTA ── */}
            <div style={{ position: 'absolute', zIndex: 60, bottom: 80, right: 40, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 12 }}>
              <UberEatsBadge />
              <a
                href={UBER_EATS_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: "'Anton', sans-serif", fontSize: 'clamp(20px, 4vw, 56px)', fontWeight: 400, color: 'white', opacity: 0.95, letterSpacing: '-0.02em', lineHeight: 1, textTransform: 'uppercase', textDecoration: 'none', transition: 'opacity 200ms' }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '0.95')}
              >
                PEDIR AHORA
                <ArrowRight style={{ width: 32, height: 32 }} strokeWidth={2.25} />
              </a>
            </div>
          </>
        )}

      </div>
    </div>
  );
}
