import React from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Legend } from 'recharts'

type Point = { timestamp: string; hr: number; temp: number; spo2: number; risk: number; alert: boolean }

export function VitalCharts({ data }: { data: Point[] }) {
  return (
    <div>
      <h2>생체 신호 추이</h2>
      <div style={{ height: 240 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="timestamp" hide />
            <YAxis domain={['auto','auto']} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="hr" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div style={{ height: 240, marginTop: 16 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="timestamp" hide />
            <YAxis domain={['auto','auto']} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="temp" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div style={{ height: 240, marginTop: 16 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="timestamp" hide />
            <YAxis domain={['auto','auto']} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="spo2" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}