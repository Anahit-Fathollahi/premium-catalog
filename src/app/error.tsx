"use client";

import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <main className="container-shell grid min-h-[55vh] place-items-center py-16 text-center">
      <div>
        <p className="eyebrow">Something went wrong</p>
        <h1 className="mt-3 text-3xl font-medium">We couldn&apos;t load this page.</h1>
        <p className="mt-3 text-sm text-muted">Please try again. If the problem continues, come back in a moment.</p>
        <button onClick={() => reset()} className="button-dark mt-7">Try again</button>
      </div>
    </main>
  );
}
