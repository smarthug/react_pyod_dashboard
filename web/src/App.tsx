import React, { useMemo, useState } from 'react'
import { RiskChart } from './components/RiskChart'
import { VitalCharts } from './components/VitalCharts'

type Row = { timestamp: string; hr: number; temp: number; spo2: number }
type AnalyzeResponse = {
  threshold: number;
  alerts: number;
  latest_alert: boolean;
  points: (Row & { risk: number; alert: boolean })[]
}

export default function App() {
  const [rows, setRows] = useState<Row[]>([])
  const [k, setK] = useState<number>(2.5)
  const [useECOD, setUseECOD] = useState(true)
  const [useIForest, setUseIForest] = useState(true)
  const [res, setRes] = useState<AnalyzeResponse | null>(null)
  const [loading, setLoading] = useState(false)

  const handleFile = async (file: File) => {
    const text = await file.text()
    // very small CSV parser for demo: expects header timestamp,hr,temp,spo2
    const lines = text.trim().split(/\r?\n/)
    const header = lines.shift()?.split(',').map(s => s.trim().toLowerCase())
    if (!header || header.length < 4) {
      alert('CSV header should include timestamp,hr,temp,spo2')
      return
    }
    const iTs = header.indexOf('timestamp')
    const iHr = header.indexOf('hr')
    const iTemp = header.indexOf('temp')
    const iSpO2 = header.indexOf('spo2')
    const parsed: Row[] = lines.map(line => {
      const t = line.split(',')
      return {
        timestamp: t[iTs],
        hr: Number(t[iHr]),
        temp: Number(t[iTemp]),
        spo2: Number(t[iSpO2]),
      }
    })
    setRows(parsed)
  }

  const analyze = async () => {
    if (!rows.length) {
      alert('먼저 CSV를 업로드하세요.')
      return
    }
    if (!useECOD && !useIForest) {
      alert('최소 1개 모델(ECOD/IForest)을 선택하세요.')
      return
    }
    setLoading(true)
    try {
      const resp = await fetch('/api/analyze?k=' + k + '&ecod=' + useECOD + '&iforest=' + useIForest, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rows })
      })
      const data: AnalyzeResponse = await resp.json()
      setRes(data)
    } catch (e) {
      console.error(e)
      alert('분석 중 오류가 발생했습니다. 서버가 실행 중인가요? (uvicorn)')
    } finally {
      setLoading(false)
    }
  }

  const latestStatus = useMemo(() => {
    if (!res) return '—'
    return res.latest_alert ? '⚠️ ALERT' : '✅ Normal'
  }, [res])

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: 16 }}>
      <h1>🩺 Health Anomaly Dashboard (React)</h1>
      <p>PyOD (ECOD + Isolation Forest) 백엔드 + React 시각화</p>

      <section style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
        <input type="file" accept=".csv" onChange={e => e.target.files && handleFile(e.target.files[0])} />
        <label>k (mean + k·std): <input type="number" value={k} step={0.1} onChange={e => setK(Number(e.target.value))} style={{ width: 80 }}/></label>
        <label><input type="checkbox" checked={useECOD} onChange={e => setUseECOD(e.target.checked)} /> ECOD</label>
        <label><input type="checkbox" checked={useIForest} onChange={e => setUseIForest(e.target.checked)} /> Isolation Forest</label>
        <button onClick={analyze} disabled={loading}>분석</button>
        <strong>현재 상태: {latestStatus}</strong>
        {res && (
          <>
            <span>임계값: {res.threshold.toFixed(3)}</span>
            <span>경보 개수: {res.alerts}</span>
          </>
        )}
      </section>

      {res ? (
        <>
          <VitalCharts data={res.points} />
          <RiskChart data={res.points} threshold={res.threshold} />
          <details>
            <summary>결과 JSON</summary>
            <pre style={{ overflow: 'auto', maxHeight: 240 }}>{JSON.stringify(res, null, 2)}</pre>
          </details>
        </>
      ) : (
        <p>CSV를 업로드하고 "분석"을 눌러 결과를 확인하세요.</p>
      )}
    </div>
  )
}