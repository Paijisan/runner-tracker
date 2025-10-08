import { useEffect, useState } from 'react'
import WorkoutsList from './WorkoutsList'
import WorkoutForm from './WorkoutForm'

export default function App() {
  const [msg, setMsg] = useState('loading...')
  const [refreshKey, setRefreshKey] = useState(0) // used to trigger list refresh

  // Check backend connection
  useEffect(() => {
    const url = `${import.meta.env.VITE_API_BASE}/health`
    fetch(url)
      .then(r => r.json())
      .then(d => setMsg(d.status || 'no status'))
      .catch(() => setMsg('error'))
  }, [])

  return (
    <div style={{ fontFamily: 'system-ui', padding: 24, maxWidth: 720 }}>
      <h1>Running Tracker</h1>
      <p>API health: <b>{msg}</b></p>

      {/* This renders your WorkoutForm and tells it to refresh the list after a new run is added */}
      <h2 style={{ marginTop: 24 }}>Add a workout</h2>
      <WorkoutForm onCreated={() => setRefreshKey(k => k + 1)} />

      {/* This renders your list of workouts */}
      <h2 style={{ marginTop: 24 }}>Workouts</h2>
      <WorkoutsList refreshKey={refreshKey} />
    </div>
  )
}
