import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-navy text-white">
      <h1 className="text-8xl font-bold text-gold mb-4">404</h1>
      <p className="text-xl text-white/60 mb-8">Page not found</p>
      <Link href="/" className="px-6 py-3 rounded-full bg-gold text-navy font-medium hover:bg-gold-light transition-colors">
        Go Home
      </Link>
    </div>
  );
}
