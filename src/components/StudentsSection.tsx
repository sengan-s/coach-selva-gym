import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Medal, RotateCw, Trophy, User } from 'lucide-react';
import { SITE_CONTENT, type StudentAchievement } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

const SECTION_SPARKS = [
  { left: '8%', top: '18%', delay: '0s' },
  { left: '88%', top: '22%', delay: '0.5s' },
  { left: '16%', top: '76%', delay: '0.9s' },
  { left: '82%', top: '72%', delay: '0.3s' },
  { left: '50%', top: '10%', delay: '0.7s' },
];

const CONFETTI_PIECES = [
  { tx: '-75px', ty: '-85px', rot: '-210deg', color: '#ffb800' },
  { tx: '-40px', ty: '-110px', rot: '180deg', color: '#ff5e1a' },
  { tx: '0px', ty: '-120px', rot: '260deg', color: '#ffe27a' },
  { tx: '45px', ty: '-105px', rot: '-190deg', color: '#f59e0b' },
  { tx: '80px', ty: '-80px', rot: '220deg', color: '#ffb800' },
  { tx: '-60px', ty: '-55px', rot: '150deg', color: '#ffe27a' },
  { tx: '65px', ty: '-50px', rot: '-160deg', color: '#ff5e1a' },
  { tx: '20px', ty: '-95px', rot: '300deg', color: '#ffb800' },
];

function GoldConfettiBurst({ burstKey, reducedMotion }: { burstKey: number; reducedMotion: boolean }) {
  if (reducedMotion || burstKey === 0) return null;
  return (
    <div
      key={burstKey}
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/3 z-30"
    >
      {CONFETTI_PIECES.map((c, idx) => (
        <span
          key={idx}
          style={
            {
              '--tx': c.tx,
              '--ty': c.ty,
              '--rot': c.rot,
              backgroundColor: c.color,
            } as React.CSSProperties
          }
          className="absolute h-2.5 w-1.5 rounded-xs animate-confetti shadow-[0_0_8px_rgba(255,184,0,0.8)]"
        />
      ))}
    </div>
  );
}

function StudentCard3D({
  student,
  isCenter,
  reducedMotion,
  onSelectCenter,
}: {
  student: StudentAchievement;
  isCenter: boolean;
  reducedMotion: boolean;
  onSelectCenter: () => void;
}) {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !isCenter) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ rx: -ny * 10, ry: nx * 12 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  const handleTap = () => {
    if (!isCenter) {
      onSelectCenter();
      return;
    }
    setFlipped((f) => !f);
  };

  const isGold = student.medalType !== 'silver';

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onClick={handleTap}
      className={`student-fly-card relative w-64 sm:w-76 h-[340px] sm:h-[365px] cursor-pointer select-none ${
        reducedMotion ? '' : 'animate-card-float'
      }`}
      style={{
        perspective: '1000px',
        transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 160ms ease-out',
      }}
    >
      {/* Rotating Glowing Orange Border */}
      <div
        aria-hidden="true"
        className="absolute -inset-[2px] rounded-2xl overflow-hidden pointer-events-none"
      >
        <div
          className={`absolute -inset-[50%] ${reducedMotion ? '' : 'animate-rim-sweep'}`}
          style={{
            background:
              'conic-gradient(from 0deg, #ff5e1a, #ffb800 20%, transparent 45%, transparent 75%, #ff5e1a 100%)',
          }}
        />
      </div>

      {/* Flipping Inner Card (Front / Back) */}
      <div
        style={{
          transformStyle: 'preserve-3d',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          transition: reducedMotion ? 'none' : 'transform 550ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="relative h-full w-full rounded-2xl"
      >
        {/* FRONT FACE */}
        <div
          style={{ backfaceVisibility: 'hidden' }}
          className="absolute inset-0 rounded-2xl bg-[#0e1015] p-4 flex flex-col justify-between overflow-hidden"
        >
          {/* Swinging & Shining Medal */}
          <div
            className={`absolute top-3 left-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border shadow-lg ${
              isGold
                ? 'border-[#ffb800] bg-gradient-to-br from-[#ffe27a] to-[#b45309] text-black shadow-[0_0_14px_rgba(255,184,0,0.65)]'
                : 'border-zinc-200 bg-gradient-to-br from-zinc-100 to-zinc-500 text-black shadow-[0_0_12px_rgba(255,255,255,0.4)]'
            } ${reducedMotion ? '' : 'animate-medal-swing'}`}
          >
            <Medal className="h-5 w-5" />
          </div>

          {/* Photo / Placeholder with Light Sweep */}
          <div className="relative h-48 w-full overflow-hidden rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center">
            {student.photo ? (
              <img
                src={student.photo}
                alt={student.name ?? 'Student athlete'}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex flex-col items-center gap-2 text-zinc-500">
                <User className="h-12 w-12 text-zinc-600" />
                <span className="text-[11px] uppercase tracking-widest">[ATHLETE PHOTO]</span>
              </div>
            )}

            {/* Moving Light Sweep Across Photo */}
            {!reducedMotion && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
              >
                <div
                  className="h-full w-1/2 animate-light-sweep"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent 0%, rgba(255,215,130,0.28) 50%, transparent 100%)',
                  }}
                />
              </div>
            )}

            {student.year && (
              <span className="absolute top-2.5 right-2.5 rounded-full bg-black/85 border border-[#ffb800]/45 px-2.5 py-0.5 font-display text-xs font-bold text-[#ffb800]">
                {student.year}
              </span>
            )}
          </div>

          {/* Name & Title */}
          <div className="text-center pt-2">
            {student.name && (
              <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white truncate">
                {student.name}
              </h3>
            )}
            {student.title && (
              <p className="mt-0.5 flex items-center justify-center gap-1.5 text-sm font-semibold text-[#ff5e1a]">
                <Trophy className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{student.title}</span>
              </p>
            )}
            <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] uppercase tracking-widest text-zinc-400">
              <RotateCw className="h-3 w-3 text-[#ffb800]" />
              <span>Tap to flip</span>
            </p>
          </div>
        </div>

        {/* BACK FACE (Full Achievement Details) */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
          className="absolute inset-0 rounded-2xl bg-gradient-to-b from-[#161820] to-[#0a0b0f] p-6 flex flex-col items-center justify-center text-center"
        >
          <div
            className={`mb-3 flex h-14 w-14 items-center justify-center rounded-full ${
              isGold
                ? 'bg-gradient-to-br from-[#ffe27a] to-[#b45309] text-black'
                : 'bg-gradient-to-br from-zinc-100 to-zinc-500 text-black'
            }`}
          >
            <Trophy className="h-7 w-7" />
          </div>
          <h3 className="font-display text-2xl font-extrabold uppercase text-white">
            {student.name ?? 'Athlete'}
          </h3>
          {student.title && (
            <p className="mt-1 font-display text-lg font-bold uppercase text-molten">
              {student.title}
            </p>
          )}
          {student.category && (
            <p className="mt-1 text-xs uppercase tracking-widest text-zinc-400">
              {student.category} {student.year ? `• ${student.year}` : ''}
            </p>
          )}
          <p className="mt-4 text-sm text-zinc-300 leading-relaxed">
            {student.details ?? 'Trained under Coach Selva.'}
          </p>
          <span className="mt-5 inline-flex items-center gap-1 text-[11px] uppercase tracking-widest text-[#ffb800]">
            <RotateCw className="h-3 w-3" />
            Tap to flip back
          </span>
        </div>
      </div>
    </div>
  );
}

export function StudentsSection({ reducedMotion }: { reducedMotion: boolean }) {
  const students = SITE_CONTENT.students;
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Scroll-triggered 3D fly-in from below
  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.student-fly-card', {
        y: 70,
        rotationX: 35,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  // Auto-slide 3D carousel (pauses when touched/hovered)
  useEffect(() => {
    if (reducedMotion || paused || students.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((i) => (i + 1) % students.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [paused, reducedMotion, students.length]);

  const currentStudent = students[activeIndex];
  const burstKey =
    !reducedMotion && currentStudent && currentStudent.medalType !== 'silver'
      ? activeIndex + 1
      : 0;

  if (students.length === 0) return null;

  const prev = () => setActiveIndex((i) => (i - 1 + students.length) % students.length);
  const next = () => setActiveIndex((i) => (i + 1) % students.length);

  return (
    <section
      ref={sectionRef}
      id="students"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      className="relative py-20 sm:py-28 px-4 sm:px-6 z-10 overflow-hidden"
    >
      {/* Sparks Behind Section */}
      {!reducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          {SECTION_SPARKS.map((sp, i) => (
            <span
              key={i}
              style={{ left: sp.left, top: sp.top, animationDelay: sp.delay }}
              className="absolute h-2 w-2 rounded-full bg-[#ff7a1a] shadow-[0_0_16px_#ff5e1a] animate-ping opacity-70"
            />
          ))}
        </div>
      )}

      <div className="relative mx-auto max-w-6xl z-10">
        <div className="text-center mb-12 reveal-up">
          <p className="font-display text-sm font-bold uppercase tracking-[0.28em] text-[#ff5e1a]">
            Next Generation
          </p>
          <h2 className="mt-2 font-display text-4xl sm:text-6xl font-extrabold uppercase text-white">
            Student <span className="text-molten">Achievements</span>
          </h2>
        </div>

        {/* 3D Perspective Carousel */}
        <div
          style={{ perspective: '1200px' }}
          className="relative mx-auto h-[380px] sm:h-[410px] max-w-4xl flex items-center justify-center"
        >
          <GoldConfettiBurst burstKey={burstKey} reducedMotion={reducedMotion} />

          {students.map((student, idx) => {
            const total = students.length;
            let offset = idx - activeIndex;
            if (total > 2) {
              if (offset > total / 2) offset -= total;
              if (offset < -total / 2) offset += total;
            }

            const isCenter = offset === 0;
            const absOffset = Math.abs(offset);
            const translateX = offset * (typeof window !== 'undefined' && window.innerWidth < 640 ? 155 : 245);
            const translateZ = -absOffset * 135;
            const rotateY = offset * -22;
            const opacity = absOffset > 1 ? 0.25 : isCenter ? 1 : 0.65;
            const zIndex = 10 - absOffset;

            return (
              <div
                key={student.id}
                style={{
                  transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg)`,
                  opacity,
                  zIndex,
                  transition: reducedMotion
                    ? 'none'
                    : 'transform 480ms cubic-bezier(0.22, 1, 0.36, 1), opacity 350ms ease',
                }}
                className="absolute"
              >
                <StudentCard3D
                  student={student}
                  isCenter={isCenter}
                  reducedMotion={reducedMotion}
                  onSelectCenter={() => setActiveIndex(idx)}
                />
              </div>
            );
          })}
        </div>

        {/* Controls */}
        {students.length > 1 && (
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous student"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-zinc-900/80 text-white hover:border-[#ff5e1a] hover:text-[#ffb800] transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2">
              {students.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`View student ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === activeIndex ? 'w-7 bg-[#ff5e1a]' : 'w-2 bg-zinc-700'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next student"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-zinc-900/80 text-white hover:border-[#ff5e1a] hover:text-[#ffb800] transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
