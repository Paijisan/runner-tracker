import { useEffect, useState } from 'react'

function App() {
  const [msg, setMsg] = useState('loading...')
  const [detail, setDetail] = useState('')

  useEffect(() => {
    const url = `${import.meta.env.VITE_API_BASE}/health`
    console.log('Fetching:', url, 'ENV:', import.meta.env.VITE_API_BASE)

    ;(async () => {
      try {
        const res = await fetch(url, { method: 'GET' })
        if (!res.ok) {
          const text = await res.text()
          setDetail(`HTTP ${res.status} – ${text.slice(0,120)}...`)
          setMsg('error')
          return
        }
        const data = await res.json()
        setMsg(data.status || 'no status')
      } catch (e) {
        setDetail(String(e))
        setMsg('error')
      }
    })()
  }, [])

  return (
    <div style={{ fontFamily: 'system-ui', padding: 24 }}>
      <h1>Running Tracker</h1>
      <p>API health: <b>{msg}</b></p>
      {msg === 'error' && (
        <pre style={{whiteSpace:'pre-wrap', background:'#f6f6f6', padding:12, borderRadius:8}}>
{detail}
        </pre>
      )}
    </div>
  )
}
export default App
