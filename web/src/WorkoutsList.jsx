// CONTRACT:
// - Fetch GET {VITE_API_BASE}/workouts on mount
// - Show "Loading workouts…" while loading
// - Show "Failed to load workouts: <msg>" if any error
// - If items=[], show "No workouts yet."
// - Else list each: date — km — pace(mm:ss/km) — notes?
import { useEffect, useState } from 'react'

function formatPace(secPerKm) {
  // TODO-1: if secPerKm is null/NaN/Infinity, return '—'
  if (secPerKm == null || !Number.isFinite(secPerKm)) return '-'
  // TODO-2: compute minutes (floor) and seconds (round)
  minutes = floor(secPerKm / 60)
  seconds = 
  // TODO-3: return `${m}:${ss}/km` with seconds padded to 2 digits
} return f"{}

export default function WorkoutsList() {
  // TODO-4: create state: items (initial null) and error (initial '')
  // const [items, setItems] = ...
  // const [error, setError] = ...

  useEffect(() => {
    // TODO-5: build url = `${import.meta.env.VITE_API_BASE}/workouts`
    // TODO-6: fetch(url):
    //   if !res.ok -> read text, throw Error('HTTP ' + res.status + ' ' + text.slice(0,120))
    //   else -> res.json() -> setItems(data.items || [])
    // TODO-7: catch(e) -> setError(String(e))
  }, [])

  // TODO-8: render states in this order:
  // if (error) -> red message "Failed to load workouts: {error}"
  // else if (items === null) -> "Loading workouts…"
  // else if (items.length === 0) -> "No workouts yet."
  // else -> render <ul> of items:
  //   km = distance_m / 1000 (two decimals)
  //   pace = (prefer server's pace_sec_per_km) or compute duration_s / (distance_m/1000)
  //   show: <li key={id}><b>{date}</b> — {km} km — {formatPace(pace)} — notes(optional)</li>

  // return (...)  // ⬅️ make sure you return one of the above
}
