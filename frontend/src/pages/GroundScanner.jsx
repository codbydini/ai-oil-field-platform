import { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

function fakeSensor() {
  return {
    timestamp: new Date().toISOString(),
    sensors: {
      magnetic_field: { value: 50000 + (Math.random()-0.5)*3000, unit:'нТ', anomaly: (Math.random()-0.5)*400, status: Math.random()>0.7?'АНОМАЛИЯ':'ҚАЛЫПТЫ' },
      gravity: { value: 9.8 + (Math.random()-0.5)*0.02, unit:'м/с²', bouguer_anomaly_mgal: (Math.random()-0.5)*150 },
      gas_microseepage: { methane_ppm: 2+Math.random()*22, ethane_ppm: 0.1+Math.random()*4, propane_ppm: Math.random()*1.5, status: Math.random()>0.6?'ЖОҒАРЫЛАҒАН':'ҚАЛЫПТЫ' },
      surface_temperature: { value_celsius: 22+Math.random()*20, thermal_gradient: 28+Math.random()*22, unit:'°C/км' },
      seismic_activity: { vibration_hz: Math.random()*12, amplitude_mm: Math.random()*2 },
    },
    device: { model:'GeoScan Pro X500', firmware:'v3.2.1', battery_pct: 75+Math.random()*25, gps_accuracy_m: 0.5+Math.random()*1.5 }
  }
}

export default function GroundScanner() {
  const [reading, setReading] = useState(fakeSensor())
  const [history, setHistory] = useState(() => Array.from({length:20},(_,i)=>({ t:i, methane: 5+Math.random()*15, mag: (Math.random()-0.5)*400, temp: 25+Math.random()*15 })))
  const [running, setRunning] = useState(true)

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => {
      const r = fakeSensor()
      setReading(r)
      setHistory(h => [...h.slice(-39), { t:Date.now(), methane: r.sensors.gas_microseepage.methane_ppm, mag: r.sensors.magnetic_field.anomaly, temp: r.sensors.surface_temperature.value_celsius }])
    }, 2000)
    return () => clearInterval(id)
  }, [running])

  const s = reading.sensors

  const sensorCards = [
    { name:'Магниттік Өріс', value:s.magnetic_field.value.toFixed(1), unit:'нТ', status:s.magnetic_field.status, sub:`Аномалия: ${s.magnetic_field.anomaly.toFixed(1)} нТ`, color:'#f0a500' },
    { name:'Тартылыс Аномалиясы', value:s.gravity.bouguer_anomaly_mgal.toFixed(2), unit:'мГал', status:'ҚАЛЫПТЫ', sub:`g = ${s.gravity.value.toFixed(5)} м/с²`, color:'#1e90ff' },
    { name:'CH₄ Микросізгіш', value:s.gas_microseepage.methane_ppm.toFixed(2), unit:'мпм', status:s.gas_microseepage.status, sub:`C₂H₆: ${s.gas_microseepage.ethane_ppm.toFixed(2)} мпм`, color:'#e05f00' },
    { name:'Бет Температурасы', value:s.surface_temperature.value_celsius.toFixed(1), unit:'°C', status:'ҚАЛЫПТЫ', sub:`Градиент: ${s.surface_temperature.thermal_gradient.toFixed(1)} °C/км`, color:'#ff4757' },
    { name:'Сейсмикалық Белсенділік', value:s.seismic_activity.vibration_hz.toFixed(2), unit:'Гц', status:'ТЫНЫШ', sub:`Амп: ${s.seismic_activity.amplitude_mm.toFixed(3)} мм`, color:'#a855f7' },
    { name:'Құрылғы Батареясы', value:reading.device.battery_pct.toFixed(0), unit:'%', status:'ҚАЛЫПТЫ', sub:`GPS ±${reading.device.gps_accuracy_m.toFixed(1)}м`, color:'#2ed573' },
  ]

  const statusCls = s => s==='ҚАЛЫПТЫ'||s==='ТЫНЫШ' ? 'normal' : s==='ЖОҒАРЫЛАҒАН' ? 'elevated' : 'anomaly'

  return (
    <div className="page fade-in">
      <div className="page-header">
        <h1>📡 Жер Сканерін Интеграциялау</h1>
        <p>GeoScan Pro X500 құрылғысынан нақты уақыттағы телеметрия — магниттік, гравитациялық, газ және сейсмикалық сенсорлар.</p>
      </div>

      <div className="card" style={{marginBottom:24}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:12}}>
          <div style={{display:'flex',alignItems:'center',gap:16}}>
            <div style={{fontSize:40}}>📡</div>
            <div>
              <div style={{fontFamily:'var(--font-display)',fontSize:16,fontWeight:700}}>{reading.device.model}</div>
              <div style={{fontSize:12,color:'var(--text-muted)'}}>Бағдарлама {reading.device.firmware} | GPS ±{reading.device.gps_accuracy_m.toFixed(1)}м</div>
              <div style={{fontSize:11,color:'var(--text-muted)',marginTop:2}}>Соңғы жаңарту: {new Date(reading.timestamp).toLocaleTimeString('kk-KZ')}</div>
            </div>
          </div>
          <button onClick={()=>setRunning(r=>!r)}
            style={{padding:'8px 18px',background:running?'rgba(255,71,87,0.12)':'rgba(46,213,115,0.12)',border:`1px solid ${running?'rgba(255,71,87,0.3)':'rgba(46,213,115,0.3)'}`,borderRadius:'var(--radius-sm)',color:running?'var(--accent-red)':'var(--accent-green)',fontWeight:700,cursor:'pointer',fontSize:13}}>
            {running ? '⏸ Тоқтату' : '▶ Жалғастыру'}
          </button>
        </div>
      </div>

      <div className="sensor-grid" style={{marginBottom:24}}>
        {sensorCards.map(sc => (
          <div className="sensor-card" key={sc.name}>
            <div className="sensor-name">{sc.name}</div>
            <div className="sensor-value" style={{color:sc.color}}>{sc.value}</div>
            <div className="sensor-unit">{sc.unit}</div>
            <div style={{fontSize:11,color:'var(--text-muted)',marginBottom:10}}>{sc.sub}</div>
            <span className={`sensor-status ${statusCls(sc.status)}`}>
              {sc.status==='ҚАЛЫПТЫ'||sc.status==='ТЫНЫШ' ? '● ' : '⚠ '}
              {sc.status}
            </span>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-title">📈 Сенсор Тарихы (Тікелей, соңғы 40 өлшем)</div>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={history} margin={{top:5,right:20,bottom:5,left:0}}>
            <CartesianGrid stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="t" hide />
            <YAxis tick={{fill:'#7a8599',fontSize:10}} />
            <Tooltip contentStyle={{background:'#0d1420',border:'1px solid rgba(255,255,255,0.07)',borderRadius:8,color:'#e8edf5',fontSize:12}} />
            <Line type="monotone" dataKey="methane" stroke="#e05f00" dot={false} name="CH₄ (мпм)" strokeWidth={2} />
            <Line type="monotone" dataKey="temp" stroke="#ff4757" dot={false} name="Темп. (°C)" strokeWidth={2} />
            <Line type="monotone" dataKey="mag" stroke="#f0a500" dot={false} name="Магн. Аномалия (нТ)" strokeWidth={1.5} />
          </LineChart>
        </ResponsiveContainer>
        <div style={{display:'flex',gap:20,marginTop:10,fontSize:12,color:'var(--text-muted)'}}>
          {[['#e05f00','CH₄ (мпм)'],['#ff4757','Темп. (°C)'],['#f0a500','Магн. Аномалия (нТ)']].map(([c,l])=>(
            <div key={l} style={{display:'flex',alignItems:'center',gap:6}}><div style={{width:16,height:3,background:c,borderRadius:2}}/>{l}</div>
          ))}
        </div>
      </div>
    </div>
  )
}
