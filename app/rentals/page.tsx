'use client'

import { useEffect, useRef } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'

export default function RentalsPage() {
  const mapContainer = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mapContainer.current) return

    mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN!

    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/light-v11',
      center: [-85.66, 30.18], // Panama City Beach
      zoom: 11,
    })

    return () => map.remove()
  }, [])

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <h1 className="text-3xl font-bold text-teal-800">Beach Rentals</h1>
        <p className="mt-2 text-stone-600">Condos and beach homes in Panama City Beach</p>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div>
            <p className="text-sm text-stone-500">Listings will appear here</p>
          </div>
          <div ref={mapContainer} className="h-[500px] rounded-lg border" />
        </div>
      </div>
    </div>
  )
}
