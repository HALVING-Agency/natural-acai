import { useState, useEffect } from 'react';
import { ArrowRight, ShoppingBag } from 'lucide-react';

const STORE_URL = 'https://www.ubereats.com/es/store/natural-acai/dYFrF5P1QeqLjVTtI7o0Fg';
const itemUrl = (uuid: string) => `${STORE_URL}?mod=quickView&itemUuid=${uuid}`;

// Category background images (Unsplash)
const IMG_BOWL = 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=600&h=320&q=80';
const IMG_SMOOTHIE = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&h=320&q=80';
const IMG_PANCAKE = 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=600&h=320&q=80';
const IMG_EXTRA = 'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=600&h=320&q=80';

interface MenuItem {
  name: string;
  description: string;
  price: string;
  uuid: string;
  accent: string;
  image: string;
}

const BOWLS: MenuItem[] = [
  { name: 'Morango Bowl', description: 'Açai, granola, plátano, fresa, arándanos, crema de cacahuete, coco rallado', price: '10,20€', uuid: 'e7298169-7039-5ad3-a8c6-a33d911e39e0', accent: '#BE185D', image: IMG_BOWL },
  { name: 'Passion Fruit', description: 'Açai, crema de maracuyá, galleta, plátano, fresa, mango, gotas de chocolate, coco rallado', price: '10,20€', uuid: 'd16a5128-a073-5b99-b3ed-abd3b73485cb', accent: '#D97706', image: IMG_BOWL },
  { name: 'Brasil Bowl', description: 'Açai, leche en polvo, granola, plátano, fresa, leche condensada, paçoca, coco rallado', price: '10,20€', uuid: '3929f780-8198-55bf-bc3a-7929ba42a020', accent: '#16A34A', image: IMG_BOWL },
  { name: 'Cacao Bowl', description: 'Açai, yogur natural, oreo, plátano, mango, crema de cacao, coco rallado', price: '10,20€', uuid: '00ed8715-cee0-5c48-b0c0-324c87ae3cc4', accent: '#92400E', image: IMG_BOWL },
  { name: 'Proteico Bowl', description: 'Açai, proteína vegetal, yogur natural, plátano, kiwi, pudin de chía, crema de cacahuete', price: '10,20€', uuid: '844ba91a-dcdb-5ac3-9bc6-f26ab2aed703', accent: '#1D4ED8', image: IMG_BOWL },
  { name: 'Organic Bowl', description: 'Açai, granola, plátano, fresa, mango, miel, coco rallado', price: '10,20€', uuid: '4d52e486-7c1d-535e-9109-137dc18643fc', accent: '#15803D', image: IMG_BOWL },
  { name: 'Natural Bowl', description: 'Açai, copos de avena, plátano, kiwi, piña, semillas de lino', price: '10,20€', uuid: '487f1ff8-fe80-5535-ba8a-6a16b0b5d1e4', accent: '#0F766E', image: IMG_BOWL },
  { name: 'Delicia Bowl', description: 'Açai, leche en polvo, granola, mango, piña, sirope de agave, semillas de chía', price: '10,20€', uuid: '22a3ad51-c01b-5daf-b919-340dc9e4b761', accent: '#7C3AED', image: IMG_BOWL },
];

const BOWLS_CUSTOM: MenuItem[] = [
  { name: 'Bowl Pequeño', description: 'Base de açai + 2 toppings a elegir', price: '9,40€', uuid: 'f1549db0-238f-4a5d-8578-2b7bef71a05c', accent: '#6D28D9', image: IMG_BOWL },
  { name: 'Bowl Mediano', description: 'Base de açai + 3 toppings a elegir', price: '12,20€', uuid: '648a9c6b-2837-5600-90c1-509fe50ffc6f', accent: '#5B21B6', image: IMG_BOWL },
  { name: 'Bowl Grande', description: 'Base de açai + 4 toppings a elegir', price: '15,20€', uuid: '654c7014-3a6b-5401-ae22-1618a6c39120', accent: '#4C1D95', image: IMG_BOWL },
];

const SMOOTHIES: MenuItem[] = [
  { name: 'Floresta', description: 'Açai, plátano, fresa', price: '7,90€', uuid: '1be1c5e0-18ac-55ff-a8e7-c3ff6fbfe475', accent: '#BE185D', image: IMG_SMOOTHIE },
  { name: 'Vigor', description: 'Kiwi, espinaca, piña, matcha', price: '7,90€', uuid: '7a55bbca-379d-59a7-a089-d2a805cf6bdb', accent: '#15803D', image: IMG_SMOOTHIE },
  { name: 'Power Up', description: 'Açai, plátano, proteína vegetal', price: '7,90€', uuid: '4381213b-d05c-5f74-828c-8b2cd3300166', accent: '#7C3AED', image: IMG_SMOOTHIE },
  { name: 'Sunset', description: 'Naranja, mango, fresa', price: '7,90€', uuid: '775c7e64-afa1-5b0c-9017-3d3689c3f1da', accent: '#EA580C', image: IMG_SMOOTHIE },
  { name: 'Amarelo', description: 'Mango, plátano, piña', price: '7,90€', uuid: '036d5c0d-0e9f-5cfd-bdfb-ee6764fe9191', accent: '#CA8A04', image: IMG_SMOOTHIE },
  { name: 'Mango Boost', description: 'Mango, proteína vegetal, semillas de chía', price: '7,90€', uuid: '65d9fbf1-9b0e-4eee-8f1c-c6215a30d92a', accent: '#D97706', image: IMG_SMOOTHIE },
];

const PANCAKES: MenuItem[] = [
  { name: 'Pancake Dolce', description: 'Crema de maracuyá, plátano, dulce de leche, coco rallado', price: '9,10€', uuid: '7481dde9-a477-50de-b84d-82cfca50eca1', accent: '#B45309', image: IMG_PANCAKE },
  { name: 'Pancake Bombon', description: 'Fresas, crema de avellana, coco rallado', price: '9,10€', uuid: 'ff7dec32-6a0a-5961-a4f3-6e7e3a587817', accent: '#BE185D', image: IMG_PANCAKE },
  { name: 'Pancake Salato', description: 'Pancake salado con ingredientes seleccionados', price: '9,10€', uuid: 'f0848d42-2775-5342-8d42-9f02a30ba22f', accent: '#1D4ED8', image: IMG_PANCAKE },
  { name: 'Pancake Blueberry', description: 'Pancake de arándanos frescos', price: '9,10€', uuid: '8bc288e3-2245-5244-bdfe-01e981c28e28', accent: '#3730A3', image: IMG_PANCAKE },
  { name: 'Iberic Toast', description: 'Tosta con jamón ibérico seleccionado', price: '10,40€', uuid: 'bfde245c-601c-446a-9c50-ef465b107273', accent: '#9A3412', image: IMG_EXTRA },
  { name: 'Salmón Toast', description: 'Tosta con salmón ahumado', price: '10,40€', uuid: '465b5193-f865-413c-a853-bc728bb581f1', accent: '#0369A1', image: IMG_EXTRA },
  { name: 'Pan de Queso', description: 'Panes de queso artesanales — bandeja de 5 unidades', price: '6,70€', uuid: '4102d894-637e-502a-8450-124ac8507eaf', accent: '#CA8A04', image: IMG_EXTRA },
];

const TABS = [
  { id: 'bowls', label: 'Bowls' },
  { id: 'smoothies', label: 'Smoothies' },
  { id: 'pancakes', label: 'Pancakes & Más' },
] as const;

type TabId = typeof TABS[number]['id'];

function MenuCard({ item, isMobile }: { item: MenuItem; isMobile: boolean }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={{
        background: '#111',
        border: `1px solid ${hovered ? item.accent + '66' : 'rgba(255,255,255,0.07)'}`,
        borderRadius: 18,
        overflow: 'hidden',
        transform: hovered ? 'translateY(-5px)' : 'translateY(0)',
        transition: 'transform 200ms ease, border-color 200ms ease, box-shadow 200ms ease',
        boxShadow: hovered ? `0 20px 40px rgba(0,0,0,0.4)` : 'none',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image header */}
      <div
        style={{
          height: isMobile ? 100 : 130,
          backgroundImage: `linear-gradient(to bottom, ${item.accent}99 0%, ${item.accent}ee 100%), url('${item.image}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'multiply',
          display: 'flex',
          alignItems: 'flex-end',
          padding: isMobile ? '10px 14px' : '14px 18px',
        }}
      >
        <span
          style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: isMobile ? 16 : 20,
            color: 'white',
            textTransform: 'uppercase',
            letterSpacing: '-0.01em',
            lineHeight: 1.1,
            textShadow: '0 2px 8px rgba(0,0,0,0.5)',
          }}
        >
          {item.name}
        </span>
      </div>

      {/* Body */}
      <div style={{ padding: isMobile ? '12px 14px 14px' : '14px 18px 18px' }}>
        <p
          style={{
            color: 'rgba(255,255,255,0.5)',
            fontSize: isMobile ? 11 : 12,
            lineHeight: 1.55,
            fontFamily: "'Inter', sans-serif",
            marginBottom: 14,
            minHeight: isMobile ? 'auto' : 52,
          }}
        >
          {item.description}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <span
            style={{
              color: 'white',
              fontWeight: 700,
              fontSize: isMobile ? 15 : 17,
              fontFamily: "'Inter', sans-serif",
            }}
          >
            {item.price}
          </span>
          <a
            href={itemUrl(item.uuid)}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              background: item.accent,
              color: 'white',
              fontFamily: "'Anton', sans-serif",
              fontSize: isMobile ? 11 : 12,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              borderRadius: 100,
              padding: isMobile ? '5px 12px' : '6px 14px',
              transition: 'opacity 150ms',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.82')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            PEDIR <ArrowRight size={isMobile ? 10 : 11} strokeWidth={2.5} />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function MenuSection() {
  const [activeTab, setActiveTab] = useState<TabId>('bowls');
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const items = activeTab === 'bowls'
    ? [...BOWLS_CUSTOM, ...BOWLS]
    : activeTab === 'smoothies'
    ? SMOOTHIES
    : PANCAKES;

  const cols = isMobile ? 2 : 3;

  return (
    <section style={{ background: '#080f0a', padding: '80px 0 100px' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 48, padding: '0 24px' }}>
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

        {/* Tab bar */}
        <div
          style={{
            display: 'inline-flex',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.10)',
            borderRadius: 100,
            padding: 4,
            gap: 4,
          }}
        >
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: activeTab === tab.id ? 'white' : 'transparent',
                color: activeTab === tab.id ? '#080f0a' : 'rgba(255,255,255,0.65)',
                fontFamily: "'Anton', sans-serif",
                fontSize: isMobile ? 13 : 15,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                border: 'none',
                borderRadius: 100,
                padding: isMobile ? '8px 16px' : '10px 24px',
                cursor: 'pointer',
                transition: 'background 200ms, color 200ms',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div
        style={{
          maxWidth: 1100,
          margin: '0 auto',
          padding: '0 24px',
          display: 'grid',
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gap: isMobile ? 12 : 20,
        }}
      >
        {items.map(item => (
          <MenuCard key={item.uuid} item={item} isMobile={isMobile} />
        ))}
      </div>

      {/* CTA full menu */}
      <div style={{ textAlign: 'center', marginTop: 48 }}>
        <a
          href={STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            background: '#06C167',
            color: 'white',
            fontFamily: "'Anton', sans-serif",
            fontSize: 17,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            textDecoration: 'none',
            borderRadius: 100,
            padding: '14px 30px',
            transition: 'opacity 150ms',
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '0.88')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
        >
          <ShoppingBag size={18} strokeWidth={2.5} />
          VER MENÚ COMPLETO EN UBER EATS
        </a>
      </div>
    </section>
  );
}
