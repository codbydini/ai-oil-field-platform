import { useState, useEffect } from 'react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const WELLS = [
  { id:'w001', name:'Теңіз-А1', status:'Өндіруде', lat:45.46, lng:53.09, base:12400 },
  { id:'w002', name:'Теңіз-А2', status:'Өндіруде', lat:45.44, lng:53.07, base:9800 },
  { id:'w003', name:'Қашаған-Б3', status:'Өндіруде', lat:45.62, lng:51.22, base:18200 },
  { id:'w004', name:'Теңіз-В7', status:'Азаюда', lat:45.43, lng:53.11, base:3100 },
  { id:'w005', name:'Гавар-Г12', status:'Өндіруде', lat:25.96, lng:49.29, base:31000 },
  { id:'w006', name:'Пермиан-Е4', status:'Айдағыш', lat:31.84, lng:-102.51, base:0 },
]

const statusClass = s => s==='Өндіруде'?'active':s==='Азаюда'?'declining':s==='Айдағыш'?'injector':'warning'

export default function LiveMonitoring() {
  const [live, setLive] = useState(() => WELLS.map(w => ({
    ...w,
    production: Math.round(w.base + (Math.random()-0.5)*200),
    pressure: Math.round(7000 + Math.random()*3000),
    temp: Math.round(50 + Math.random()*80),
    waterCut: Math.round(5 + Math.random()*35),
    connected: true,
  })))
  const [totalHistory, setTotalHistory] = useState(() =>
    Array.from({length:30},(_,i)=>({ t:i, total:Math.round(74000+(Math.random()-0.5)*2000) }))
  )
  const [tick, setTick] = useState(0)
  const [running, setRunning] = useState(true)

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => {
      setTick(t => t+1)
      setLive(prev => prev.map(w => ({
        ...w,
        production: Math.max(0, Math.round(w.base + (Math.random()-0.5)*400)),
        pressure: Math.round(7000 + Math.random()*3000),
        temp: Math.round(50 + Math.random()*80),
        waterCut: Math.round(5 + Math.random()*35),
        connected: Math.random() > 0.05,
      })))
      setTotalHistory(h => {
        const newTotal = Math.round(74000 + (Math.random()-0.5)*3000)
        return [...h.slice(-39), { t:Date.now(), total:newTotal }]
      })
    }, 2000)
    return () => clearInterval(id)
  }, [running])

  const totalProduction = live.filter(w=>w.status!=='Айдағыш').reduce((s,w)=>s+w.production, 0)
  const online = live.filter(w=>w.connected).length

  return (
    <div className="page fade-in">
      <div className="page-header">
        <h1>📊 Тікелей Бақылау Тақтасы</h1>
        <p>Барлық белсенді ұңғымалардан нақты уақыттағы телеметрия — өндіріс, қысым, температура және сенсор күйлері.</p>
      </div>

      {/* Басқару панелі */}
      <div className="card" style={{marginBottom:24}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:12}}>
          <div style={{display:'flex',alignItems:'center',gap:16}}>
            <div style={{display:'flex',alignItems:'center',gap:8,fontSize:13}}>
              <div style={{width:8,height:8,borderRadius:'50%',background:'var(--accent-green)',animation:'pulse 2s infinite'}}/>
              <b>{online}</b><span style={{color:'var(--text-muted)'}}> / {live.length} ұңғыма желіде</span>
            </div>
            <div style={{height:20,width:1,background:'var(--border)'}}/>
            <div style={{fontSize:13}}>Жиынтық: <b style={{color:'var(--accent-primary)'}}>{totalProduction.toLocaleString()} БМТК</b></div>
            <div style={{height:20,width:1,background:'var(--border)'}}/>
            <div style={{fontSize:12,color:'var(--text-muted)'}}>#{tick} жаңарту · 2 секунд сайын</div>
          </div>
          <button onClick={()=>setRunning(r=>!r)}
            style={{padding:'7px 18px',background:running?'rgba(255,71,87,0.12)':'rgba(46,213,115,0.12)',
              border:`1px solid ${running?'rgba(255,71,87,0.3)':'rgba(46,213,115,0.3)'}`,
              borderRadius:'var(--radius-sm)',color:running?'var(--accent-red)':'var(--accent-green)',fontWeight:700,cursor:'pointer',fontSize:13}}>
            {running ? '⏸ Тоқтату' : '▶ Жалғастыру'}
          </button>
        </div>
      </div>

      {/* Жиынтық график */}
      <div className="card" style={{marginBottom:24}}>
        <div className="card-title">📈 Жалпы Флот Өндірісі (Тікелей)</div>
        <ResponsiveContainer width="100%" height={150}>
          <AreaChart data={totalHistory} margin={{top:5,right:10,bottom:0,left:0}}>
            <defs>
              <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f0a500" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#f0a500" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="t" hide />
            <YAxis tick={{fill:'#7a8599',fontSize:10}} tickFormatter={v=>`${(v/1000).toFixed(0)}К`} domain={['auto','auto']} />
            <Tooltip contentStyle={{background:'#0d1420',border:'1px solid rgba(255,255,255,0.07)',borderRadius:8,color:'#e8edf5',fontSize:12}}
              formatter={v=>[`${v.toLocaleString()} БМТК`,'']} />
            <Area type="monotone" dataKey="total" stroke="#f0a500" strokeWidth={2} fill="url(#areaGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Ұңғыма карталары */}
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))',gap:16}}>
        {live.map(w => (
          <div key={w.id} className="card" style={{borderColor:w.connected?'var(--border)':'rgba(255,71,87,0.3)'}}>
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:14}}>
              <div>
                <div style={{fontFamily:'var(--font-display)',fontWeight:700,fontSize:15}}>{w.name}</div>
                <div style={{fontSize:11,color:'var(--text-muted)',marginTop:2}}>{w.lat.toFixed(3)}°, {w.lng.toFixed(3)}°</div>
              </div>
              <div style={{display:'flex',flexDirection:'column',alignItems:'flex-end',gap:4}}>
                <span className={`badge ${statusClass(w.status)}`}>{w.status}</span>
                <span style={{fontSize:10,color:w.connected?'var(--accent-green)':'var(--accent-red)'}}>
                  {w.connected?'● ЖЕЛІДЕ':'○ ЖЕЛІДЕ ЕМЕС'}
                </span>
              </div>
            </div>
            {[
              ['⛽ Өндіріс', w.status==='Айдағыш'?'—':`${w.production.toLocaleString()} БМТК`, 'var(--accent-primary)'],
              ['🔵 Қысым', `${w.pressure.toLocaleString()} PSI`, w.pressure<6500?'var(--accent-red)':'var(--text-primary)'],
              ['🌡️ Темп.', `${w.temp}°C`, w.temp>110?'var(--accent-red)':'var(--text-primary)'],
              ['💧 Су Кесінділігі', `${w.waterCut}%`, w.waterCut>30?'var(--accent-red)':'var(--text-primary)'],
            ].map(([l,v,c])=>(
              <div key={l} style={{display:'flex',justifyContent:'space-between',padding:'6px 0',borderBottom:'1px solid rgba(255,255,255,0.04)',fontSize:13}}>
                <span style={{color:'var(--text-secondary)'}}>{l}</span>
                <span style={{fontWeight:600,color:c}}>{v}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
