import Link from "next/link";
export default function NotFound() {
  return <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center gap-6 px-6"><p className="text-sm font-bold text-gold">404 · Satoshi Dreams</p><h1 className="font-serif text-5xl">This dream is still missing.</h1><nav aria-label="Choose language" className="flex flex-wrap gap-5"><Link href="/en/">Explore in English</Link><Link href="/pt-br/">Explorar em português</Link><Link href="/es/">Explorar en español</Link></nav></main>;
}
