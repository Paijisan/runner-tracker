// WorkoutsList.jsx
// ---------------------------
// Displays a list of workouts fetched from the Flask backend.
// Demonstrates: fetching data with useEffect, managing state with useState,
// and conditional rendering for loading, error, and empty cases.

import { useEffect, useState } from 'react'

// Helper function — converts seconds per km → "m:ss/km"
function formatPace(secPerKm) {
  if (secPerKm == null || !Number.isFinite(secPerKm) || secPerKm <= 0) return '—'
  const m = Math.floor(secPerKm / 60)
  const s = Math.round(secPerKm % 60)
  return `${m}:${String(s).padStart(2, '0')}/km`
}

export default function WorkoutsList({ refreshKey = 0 }) {
  // Component state
  // items: stores workouts array (null = not loaded yet)
  // error: stores any error message from fetch
  const [items, setItems] = useState(null)
  const [error, setError] = useState('')

  // useEffect — runs once (or when refreshKey changes) to load workouts
  useEffect(() => {
    const base = import.meta.env.VITE_API_BASE // e.g., http://localhost:5000/api
    const url = `${base}/workouts`
    console.log('Fetching workouts from:', url)

    fetch(url)
      .then(r => {
        // If not ok, throw a descriptive error
        if (!r.ok) {
          return r.text().then(t => {
            throw new Error(`HTTP ${r.status}: ${t}`)
          })
        }
        return r.json()
      })
      .then(data => {
        // Ensure we always store an array
        setItems(Array.isArray(data.items) ? data.items : [])
      })
      .catch(e => {
        console.error('Failed to fetch workouts:', e)
        setError(String(e))
      })
  }, [refreshKey]) // re-fetch if refreshKey changes (e.g., after adding a workout)

  // --- Conditional Rendering States ---

  if (error)
    return <div style={{ color: '#b00' }}>Failed to load workouts: {error}</div>

  if (items === null)
    return <div>Loading workouts…</div>

  if (items.length === 0)
    return <div>No workouts yet.</div>

  // --- Render the list of workouts ---
  return (
    <ul style={{ paddingLeft: 18 }}>
      {items.map(w => {
        // Convert meters → kilometers
        const km = (w.distance_m ?? 0) / 1000
        // Compute pace if backend didn’t include one
        const computed = w.distance_m ? (w.duration_s / (w.distance_m / 1000)) : null
        const pace = w.pace_sec_per_km ?? computed

        return (
          <li key={w.id} style={{ marginBottom: 8 }}>
            <b>{w.date}</b> — {km.toFixed(2)} km — {formatPace(pace)}
            {w.notes ? <> — <i>{w.notes}</i></> : null}
          </li>
        )
      })}
    </ul>
  )
}
