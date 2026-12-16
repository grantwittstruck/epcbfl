import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="text-xl font-bold text-teal-700">EPCBFL</div>
          <nav className="flex gap-6 text-sm">
            <Link href="/businesses">Businesses</Link>
            <Link href="/rentals">Rentals</Link>
            <Link href="/map">Map</Link>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-16 text-center">
        <h1 className="text-5xl font-bold tracking-tight">Everything Panama City Beach</h1>
        <p className="mt-4 text-lg text-stone-600">
          Discover local businesses and beach rentals in Panama City Beach.
        </p>
      </section>
    </main>
  )
}
