import React from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, ReferenceLine, Legend } from 'recharts'

type Point = { timestamp: string; hr: number; temp: number; spo2: number; risk: number; alert: boolean }

export function RiskChart({ data, threshold }: { data: Point[]; threshold: number }) {
  return (
    <div>
      <h2>Risk & Threshold</h2>
      <div style={{ height: 260 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="timestamp" hide />
            <YAxis domain={['auto','auto']} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="risk" dot={false} />
            <ReferenceLine y={threshold} strokeDasharray="8 4" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}