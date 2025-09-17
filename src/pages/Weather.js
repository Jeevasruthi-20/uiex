import { useEffect, useState } from 'react'

export default function Weather() {
  const [city, setCity] = useState('Erode')
  const [temp, setTemp] = useState(null)
  const [loading, setLoading] = useState(false)

  async function fetchWeather() {
    try {
      setLoading(true)
      const res = await fetch('https://api.open-meteo.com/v1/forecast?latitude=11.34&longitude=77.72&current=temperature_2m')
      const data = await res.json()
      setTemp(data?.current?.temperature_2m ?? null)
    } catch {
      setTemp(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchWeather() }, [])

  return (
    <div>
      <h2>Weather Lookup</h2>
      <p>Shows current temperature for {city} (Open‑Meteo).</p>
      <button onClick={fetchWeather} disabled={loading}>{loading ? 'Loading...' : 'Refresh'}</button>
      <div style={{marginTop:'12px'}}>
        {temp === null ? 'No data' : `Temperature: ${temp}°C`}
      </div>
    </div>
  )
}


