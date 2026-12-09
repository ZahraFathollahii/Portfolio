"use client";

import { Component, Suspense, type ReactNode } from "react";

type InteractiveBoundaryProps = {
  children: ReactNode;
  loading: string;
  error: string;
  reload: string;
};

/** Optional enhancements must not take down the surrounding portfolio. */
export class InteractiveBoundary extends Component<
  InteractiveBoundaryProps,
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="my-4 rounded-card border border-border bg-surface p-4 text-sm">
          <p role="alert" className="text-muted">
            {this.props.error}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-3 min-h-11 rounded-control border border-border px-4 text-text hover:border-accent"
          >
            {this.props.reload}
          </button>
        </div>
      );
    }
    return (
      <Suspense
        fallback={
          <p role="status" className="my-4 text-sm text-muted">
            {this.props.loading}
          </p>
        }
      >
        {this.props.children}
      </Suspense>
    );
  }
}
