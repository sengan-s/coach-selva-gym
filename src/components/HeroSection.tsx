import { useEffect, useRef, useState } from 'react';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONTENT, getCallUrl } from '../data/content';

interface HeroSectionProps {
  reducedMotion: boolean;
}

const BACK_SPARKS = [
  { left: '20%', top: '28%', size: 'h-2 w-2', delay: '0s' },
  { left: '76%', top: '22%', size: 'h-2 w-2', delay: '0.5s' },
  { left: '14%', top: '60%', size: 'h-1.5 w-1.5', delay: '1.0s' },
  { left: '84%', top: '54%', size: 'h-1.5 w-1.5', delay: '0.3s' },
  { left: '46%', top: '14%', size: 'h-1.5 w-1.5', delay: '0.8s' },
];

const FRONT_SPARKS = [
  { left: '28%', bottom: '28%', size: 'h-2 w-2', delay: '0.2s' },
  { left: '70%', bottom: '36%', size: 'h-2 w-2', delay: '0.7s' },
  { left: '52%', bottom: '22%', size: 'h-1.5 w-1.5', delay: '1.2s' },
  { left: '22%', bottom: '44%', size: 'h-1.5 w-1.5', delay: '0.4s' },
];

export function HeroSection({ reducedMotion }: HeroSectionProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0 });
  const [hasLoopVideo, setHasLoopVideo] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(SITE_CONTENT.coach.loopVideo, { method: 'HEAD' })
      .then((res) => {
        const ct = res.headers.get('content-type') ?? '';
        if (active && res.ok && ct.includes('video')) {
          setHasLoopVideo(true);
        }
      })
      .catch(() => {
        // Fallback to transparent cut-out image
      });
    return () => {
      active = false;
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({
      rx: -ny * 9,
      ry: nx * 12,
      px: nx * 16,
      py: ny * 12,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, px: 0, py: 0 });

  return (
    <section
      id="hero"
      className="relative h-[100svh] max-h-[100svh] min-h-[600px] flex flex-col justify-between pt-20 sm:pt-24 pb-6 sm:pb-8 px-4 sm:px-6 overflow-hidden"
    >
      <div className="mx-auto flex-1 min-h-0 w-full max-w-5xl flex flex-col items-center justify-between gap-2 sm:gap-4">
        {/* Large Centered Transparent Coach Cut-Out (whole head below navbar, thin outline rim light) */}
        <div
          ref={stageRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
          style={{ perspective: '1100px' }}
          className="relative flex-1 min-h-0 w-full max-w-[380px] sm:max-w-[460px] flex items-end justify-center select-none touch-pan-y"
        >
          <div
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transformStyle: 'preserve-3d',
              transition: 'transform 160ms ease-out',
            }}
            className="relative w-full h-full flex items-end justify-center"
          >
            {/* Smoke BEHIND Coach */}
            <div
              aria-hidden="true"
              style={{
                transform: `translateZ(-20px) translate(${-tilt.px * 0.4}px, ${-tilt.py * 0.4}px)`,
                background:
                  'radial-gradient(ellipse at 50% 88%, rgba(255,94,26,0.22) 0%, rgba(24,26,32,0.65) 48%, transparent 78%)',
              }}
              className={`pointer-events-none absolute inset-x-0 bottom-0 h-44 z-0 blur-2xl ${
                reducedMotion ? '' : 'animate-smoke-drift'
              }`}
            />

            {/* Sparks BEHIND Coach */}
            {!reducedMotion && (
              <div
                aria-hidden="true"
                style={{ transform: `translateZ(-15px) translate(${-tilt.px * 0.35}px, ${-tilt.py * 0.35}px)` }}
                className="pointer-events-none absolute inset-0 z-0"
              >
                {BACK_SPARKS.map((sp, i) => (
                  <span
                    key={`bs-${i}`}
                    style={{ left: sp.left, top: sp.top, animationDelay: sp.delay }}
                    className={`absolute ${sp.size} rounded-full bg-[#ff7a1a] shadow-[0_0_14px_#ff5e1a] animate-ping`}
                  />
                ))}
              </div>
            )}

            {/* Entrance Rise + Body Sway + Breathing + Thin Exact-Outline Pulsing Rim Light */}
            <div
              style={{
                transform: `translateZ(30px) translate(${tilt.px * 0.35}px, ${tilt.py * 0.35}px)`,
              }}
              className={`relative z-10 h-full w-full flex items-end justify-center ${
                reducedMotion ? '' : 'animate-coach-rise'
              }`}
            >
              <div
                className={`relative h-full w-full flex items-end justify-center ${
                  reducedMotion ? '' : 'animate-coach-sway'
                }`}
              >
                {hasLoopVideo ? (
                  <video
                    src={SITE_CONTENT.coach.loopVideo}
                    autoPlay
                    loop
                    muted
                    playsInline
                    onError={() => setHasLoopVideo(false)}
                    className={`max-h-full w-auto max-w-full object-contain object-bottom pointer-events-none ${
                      reducedMotion ? '' : 'animate-coach-breathe animate-rim-pulse'
                    }`}
                  />
                ) : (
                  <img
                    src={SITE_CONTENT.coach.cutoutImage}
                    alt={`${SITE_CONTENT.coach.name} - ${SITE_CONTENT.coach.alias}`}
                    className={`max-h-full w-auto max-w-full object-contain object-bottom pointer-events-none ${
                      reducedMotion ? '' : 'animate-coach-breathe animate-rim-pulse'
                    }`}
                  />
                )}

                {/* Moving Light Sweep Across Coach Body */}
                {!reducedMotion && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen"
                  >
                    <div
                      className="h-full w-1/3 animate-light-sweep"
                      style={{
                        background:
                          'linear-gradient(90deg, transparent 0%, rgba(255,184,0,0.22) 50%, transparent 100%)',
                      }}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Smoke IN FRONT (at waist) */}
            <div
              aria-hidden="true"
              style={{
                transform: 'translateZ(45px)',
                background:
                  'radial-gradient(ellipse at 50% 96%, rgba(12,13,18,0.85) 0%, rgba(255,94,26,0.16) 45%, transparent 75%)',
              }}
              className={`pointer-events-none absolute inset-x-0 bottom-0 h-20 z-20 blur-lg ${
                reducedMotion ? '' : 'animate-smoke-drift'
              }`}
            />

            {/* Sparks IN FRONT of Coach */}
            {!reducedMotion && (
              <div
                aria-hidden="true"
                style={{ transform: `translateZ(55px) translate(${tilt.px * 0.6}px, ${tilt.py * 0.6}px)` }}
                className="pointer-events-none absolute inset-0 z-20"
              >
                {FRONT_SPARKS.map((sp, i) => (
                  <span
                    key={`fs-${i}`}
                    style={{ left: sp.left, bottom: sp.bottom, animationDelay: sp.delay }}
                    className={`absolute ${sp.size} rounded-full bg-[#ffb800] shadow-[0_0_14px_#ff5e1a] animate-pulse`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Gym Name, Address, and Two Big Action Buttons */}
        <div className="w-full text-center z-20 shrink-0">
          <h1 className="hero-stagger font-display text-4xl sm:text-6xl font-extrabold uppercase leading-[0.95] tracking-tight text-white">
            <span className="text-molten">{SITE_CONTENT.gym.name}</span>
          </h1>

          <p className="hero-stagger mt-1.5 inline-flex items-center justify-center gap-1.5 text-sm sm:text-base font-medium text-zinc-300">
            <MapPin className="h-4 w-4 shrink-0 text-[#ff5e1a]" />
            <span>{SITE_CONTENT.contact.address}</span>
          </p>

          <div className="hero-stagger mt-3.5 sm:mt-5 grid grid-cols-2 gap-3 max-w-md mx-auto">
            <a
              href={`https://wa.me/91${SITE_CONTENT.contact.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#25D366] to-[#128C7E] px-4 py-3.5 sm:py-4 font-display text-lg sm:text-xl font-extrabold uppercase tracking-wider text-white shadow-[0_0_24px_rgba(37,211,102,0.38)] hover:brightness-110 active:scale-[0.98] transition-all"
            >
              <MessageCircle className="h-5 w-5 shrink-0" />
              <span>WhatsApp</span>
            </a>

            <a
              href={getCallUrl()}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ff5e1a] to-[#f59e0b] px-4 py-3.5 sm:py-4 font-display text-lg sm:text-xl font-extrabold uppercase tracking-wider text-black shadow-[0_0_24px_rgba(255,94,26,0.4)] hover:brightness-110 active:scale-[0.98] transition-all"
            >
              <Phone className="h-5 w-5 shrink-0" />
              <span>Call</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
