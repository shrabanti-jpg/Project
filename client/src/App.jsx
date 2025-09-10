import React, { useState } from 'react'
import Meeting from './Meeting'

export default function App() {
  const [joined, setJoined] = useState(false)
  const [meetingInfo, setMeetingInfo] = useState(null)
  const [name, setName] = useState('Guest')

  async function start() {
    const meetRes = await fetch('http://localhost:4000/api/create-meeting', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: '1-on-1 demo' }) })
    const meeting = await meetRes.json()
    const partRes = await fetch(`http://localhost:4000/api/meetings/${meeting.id}/add-participant`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    })
    const participant = await partRes.json()
    setMeetingInfo({ meeting, participant })
    setJoined(true)
  }

  return (
    <div style={{ padding: 20 }}>
      {!joined ? (
        <div>
          <h2>Dyte demo</h2>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
          <button onClick={start} style={{ marginLeft: 8 }}>Start / Join</button>
        </div>
      ) : (
        <Meeting meetingInfo={meetingInfo} />
      )}
    </div>
  )
}
