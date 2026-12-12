export default function Loading() {
  return (
    <main className="container-shell py-16">
      <div className="h-9 w-48 animate-pulse rounded-lg bg-stone-200" />
      <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index}>
            <div className="aspect-[4/4.5] animate-pulse rounded-2xl bg-stone-200" />
            <div className="mt-4 h-3 w-2/3 animate-pulse rounded bg-stone-200" />
            <div className="mt-2 h-3 w-1/3 animate-pulse rounded bg-stone-200" />
          </div>
        ))}
      </div>
    </main>
  );
}
