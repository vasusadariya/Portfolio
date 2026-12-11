'use client';

import { Component, ErrorInfo, ReactNode } from "react";
import { useQuickViewStore } from "@stores";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

const Fallback = () => {
  const setOpen = useQuickViewStore((state) => state.setOpen);

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-[#111] p-6 text-center text-white">
      <div className="max-w-md">
        <p className="mb-2 text-2xl" style={{ fontFamily: 'var(--font-soria)' }}>
          The 3D scene couldn&apos;t load.
        </p>
        <p className="mb-6 text-sm text-white/60">
          This usually means a slow connection or WebGL is turned off. Everything is still here in the quick view.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="rounded-full bg-white px-5 py-2 text-sm font-medium text-black transition hover:bg-white/80">
            Open quick view
          </button>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-full border border-white/30 px-5 py-2 text-sm text-white transition hover:bg-white/10">
            Try again
          </button>
        </div>
      </div>
    </div>
  );
};

/**
 * Catches errors thrown while building the 3D scene (for example a model that
 * failed to download) so one bad asset doesn't replace the whole site with
 * Next.js's "Application error" screen.
 */
class SceneErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('3D scene failed to load:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) return <Fallback />;
    return this.props.children;
  }
}

export default SceneErrorBoundary;
