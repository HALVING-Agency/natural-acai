import { useState, useEffect } from 'react';
import { Phone, MapPin, Clock } from 'lucide-react';

const PHONE = '919 95 95 95';
const WHATSAPP_URL = 'https://wa.me/34919959595';
const INSTAGRAM_URL = 'https://www.instagram.com/naturala.17/';
const FACEBOOK_URL = 'https://www.facebook.com/61577746176921';
const UBER_EATS_URL = 'https://www.ubereats.com/es/store/natural-acai/dYFrF5P1QeqLjVTtI7o0Fg';

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  );
}

export default function ContactSection() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const labelStyle: React.CSSProperties = {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 10,
    fontWeight: 600,
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
    fontFamily: "'Inter', sans-serif",
    marginBottom: 6,
  };

  return (
    <section style={{ background: '#060b07', padding: '80px 0 0' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
        {/* Section header */}
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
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
            Encuéntranos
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
            CONTACTO
          </h2>
        </div>

        {/* Map + info grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1.2fr 1fr',
            gap: 32,
            alignItems: 'start',
            marginBottom: 64,
          }}
        >
          {/* Map */}
          <div
            style={{
              borderRadius: 20,
              overflow: 'hidden',
              border: '1px solid rgba(255,255,255,0.08)',
              flexShrink: 0,
            }}
          >
            <iframe
              src="https://maps.google.com/maps?q=Natural+Açai+Av+Andalucia+2+San+Sebastian+de+los+Reyes+Madrid&output=embed&hl=es&z=16"
              width="100%"
              height={isMobile ? 260 : 400}
              style={{ border: 0, display: 'block' }}
              loading="lazy"
              title="Natural Açai ubicación"
            />
          </div>

          {/* Contact info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {/* Address */}
            <div>
              <p style={labelStyle}>Dirección</p>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <MapPin size={16} color="rgba(255,255,255,0.5)" style={{ marginTop: 2, flexShrink: 0 }} />
                <p style={{ color: 'rgba(255,255,255,0.85)', fontFamily: "'Inter', sans-serif", fontSize: 15, lineHeight: 1.6, margin: 0 }}>
                  Av. de Andalucía, 2, Local 15<br />
                  San Sebastián de los Reyes<br />
                  Madrid, 28702
                </p>
              </div>
            </div>

            {/* Hours */}
            <div>
              <p style={labelStyle}>Horario</p>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <Clock size={16} color="rgba(255,255,255,0.5)" style={{ marginTop: 2, flexShrink: 0 }} />
                <p style={{ color: 'rgba(255,255,255,0.85)', fontFamily: "'Inter', sans-serif", fontSize: 15, lineHeight: 1.7, margin: 0 }}>
                  Lunes – Domingo<br />
                  Cierre: 22:30
                </p>
              </div>
            </div>

            {/* Phone */}
            <div>
              <p style={labelStyle}>Teléfono</p>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <Phone size={16} color="rgba(255,255,255,0.5)" style={{ flexShrink: 0 }} />
                <a
                  href="tel:+34919959595"
                  style={{
                    color: 'white',
                    fontFamily: "'Anton', sans-serif",
                    fontSize: 24,
                    letterSpacing: '0.02em',
                    textDecoration: 'none',
                  }}
                >
                  {PHONE}
                </a>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                background: '#25D366',
                color: 'white',
                fontFamily: "'Anton', sans-serif",
                fontSize: 15,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                borderRadius: 100,
                padding: '13px 24px',
                width: 'fit-content',
                transition: 'opacity 150ms',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.88')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            >
              <WhatsAppIcon />
              ESCRIBIR POR WHATSAPP
            </a>

            {/* Social links */}
            <div>
              <p style={labelStyle}>Redes sociales</p>
              <div style={{ display: 'flex', gap: 10 }}>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.10)',
                    color: 'rgba(255,255,255,0.85)',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 13,
                    fontWeight: 600,
                    textDecoration: 'none',
                    borderRadius: 100,
                    padding: '9px 18px',
                    transition: 'background 150ms',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.13)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.07)')}
                >
                  <InstagramIcon />
                  @naturala.17
                </a>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.10)',
                    color: 'rgba(255,255,255,0.85)',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 13,
                    fontWeight: 600,
                    textDecoration: 'none',
                    borderRadius: 100,
                    padding: '9px 18px',
                    transition: 'background 150ms',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.13)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.07)')}
                >
                  <FacebookIcon />
                  Facebook
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer bar */}
      <div
        style={{
          borderTop: '1px solid rgba(255,255,255,0.06)',
          padding: '24px 24px',
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          maxWidth: 1100,
          margin: '0 auto',
        }}
      >
        <p style={{ color: 'rgba(255,255,255,0.28)', fontSize: 12, fontFamily: "'Inter', sans-serif", textAlign: isMobile ? 'center' : 'left' }}>
          © 2025 Natural Açaí — Sabor Tropical. Todos los derechos reservados.
        </p>
        <a
          href={UBER_EATS_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            color: 'rgba(255,255,255,0.4)',
            fontFamily: "'Inter', sans-serif",
            fontSize: 12,
            textDecoration: 'none',
            transition: 'color 150ms',
          }}
          onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.75)')}
          onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}
        >
          Pedir en Uber Eats →
        </a>
      </div>
    </section>
  );
}
