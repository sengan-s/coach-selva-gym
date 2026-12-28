import React, { Component, Suspense, lazy } from 'react';
import type { PerformanceProfile } from '../../hooks/useDevicePerformance';

const LazyGymScene = lazy(() => import('./GymScene'));

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function StaticFallbackBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      {/* Dramatic molten radial glows */}
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[90vw] max-w-[900px] h-[520px] rounded-full blur-[140px] opacity-30"
        style={{ background: 'radial-gradient(circle, #ff5e1a 0%, #f59e0b 40%, transparent 75%)' }}
      />
      <div
        className="absolute bottom-0 right-0 w-[60vw] h-[420px] rounded-full blur-[130px] opacity-20"
        style={{ background: 'radial-gradient(circle, #f59e0b 0%, transparent 70%)' }}
      />
      {/* Subtle gym iron grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
    </div>
  );
}

interface SceneWrapperProps {
  profile: PerformanceProfile;
  scrollProgressRef: React.MutableRefObject<number>;
}

export function SceneWrapper({ profile, scrollProgressRef }: SceneWrapperProps) {
  if (!profile.webglSupported) {
    return <StaticFallbackBackdrop />;
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    >
      {/* Atmospheric smoke & molten rim backdrop behind 3D canvas */}
      <div
        className="absolute inset-0 opacity-45"
        style={{
          background:
            'radial-gradient(circle at 50% 22%, rgba(255,94,26,0.18) 0%, rgba(17,18,22,0.4) 45%, #060608 85%)',
        }}
      />
      <WebGLErrorBoundary fallback={<StaticFallbackBackdrop />}>
        <Suspense fallback={<StaticFallbackBackdrop />}>
          <LazyGymScene
            particleCount={profile.particleCount}
            dpr={profile.dpr}
            isMobile={profile.isMobile}
            prefersReducedMotion={profile.prefersReducedMotion}
            scrollProgressRef={scrollProgressRef}
          />
        </Suspense>
      </WebGLErrorBoundary>
    </div>
  );
}
