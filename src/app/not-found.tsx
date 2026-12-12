import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-shell grid min-h-[55vh] place-items-center py-16 text-center">
      <div>
        <p className="eyebrow">404 · Page not found</p>
        <h1 className="mt-3 text-3xl font-medium">This page took a wrong turn.</h1>
        <p className="mt-3 text-sm text-muted">The item you are looking for may have moved or no longer exists.</p>
        <Link href="/" className="button-dark mt-7 inline-flex">Back to collection</Link>
      </div>
    </main>
  );
}
