// WorkoutForm.jsx
// ---------------------------
// Lets you add new workouts through a form.
// On success: clears inputs and triggers onCreated() to refresh the list.

import { useState } from 'react'

export default function WorkoutForm({ onCreated }) {
  // Track form input state
  const [date, setDate] = useState('')
  const [distanceM, setDistanceM] = useState('') // distance in meters
  const [durationS, setDurationS] = useState('') // duration in seconds
  const [notes, setNotes] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  // Handles when the user clicks "Add workout"
  const handleSubmit = async (e) => {
    e.preventDefault() // prevents full page reload
    setError('')

    // Simple client-side validation
    if (!date || !distanceM || !durationS) {
      setError('Please fill in the date, distance, and duration.')
      return
    }

    setSaving(true)
    try {
      const base = import.meta.env.VITE_API_BASE
      const res = await fetch(`${base}/workouts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date,
          distance_m: Number(distanceM),
          duration_s: Number(durationS),
          notes: notes || undefined,
        }),
      })

      // Handle API errors cleanly
      if (!res.ok) {
        const text = await res.text()
        throw new Error(`HTTP ${res.status}: ${text}`)
      }

      // Successfully added — notify parent to refresh list
      if (onCreated) onCreated()

      // Reset form fields
      setDate('')
      setDistanceM('')
      setDurationS('')
      setNotes('')
    } catch (err) {
      setError(String(err))
    } finally {
      setSaving(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: 'grid',
        gap: 8,
        maxWidth: 420,
        marginTop: 16,
        padding: 12,
        border: '1px solid #ddd',
        borderRadius: 8,
      }}
    >
      <label>
        <div>Date</div>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </label>

      <label>
        <div>Distance (meters)</div>
        <input
          type="number"
          min="1"
          value={distanceM}
          onChange={(e) => setDistanceM(e.target.value)}
          required
        />
      </label>

      <label>
        <div>Duration (seconds)</div>
        <input
          type="number"
          min="1"
          value={durationS}
          onChange={(e) => setDurationS(e.target.value)}
          required
        />
      </label>

      <label>
        <div>Notes (optional)</div>
        <input
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Easy run"
        />
      </label>

      {error && <div style={{ color: '#b00' }}>{error}</div>}

      <button disabled={saving}>
        {saving ? 'Saving…' : 'Add Workout'}
      </button>
    </form>
  )
}
