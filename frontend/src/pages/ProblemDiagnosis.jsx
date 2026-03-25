import { useState } from 'react'

const WELLS = [
  { id:'w001', name:'Теңіз-А1', field:'Теңіз', status:'Өндіруде', health:0.91, production:12400, pressure:8900, water_cut:12.3, issues:[] },
  { id:'w002', name:'Теңіз-А2', field:'Теңіз', status:'Өндіруде', health:0.85, production:9800, pressure:8600, water_cut:18.1, issues:['Су кесінділігі жоғарылауда'] },
  { id:'w003', name:'Қашаған-Б3', field:'Қашаған', status:'Өндіруде', health:0.96, production:18200, pressure:10200, water_cut:5.7, issues:[] },
  { id:'w004', name:'Теңіз-В7', field:'Теңіз', status:'Азаюда', health:0.54, production:3100, pressure:6100, water_cut:38.5, issues:['Қысым төмендеді','Су кесінділігі жоғары','Өндіріс азаюда'] },
  { id:'w005', name:'Гавар-Г12', field:'Гавар', status:'Өндіруде', health:0.78, production:31000, pressure:4800, water_cut:28.4, issues:['Су айдау қажет'] },
]

function HealthRing({ score }) {
  const r=40, circ=2*Math.PI*r
  const color = score>=0.8?'#2ed573':score>=0.6?'#f0a500':'#ff4757'
  return (
    <svg viewBox="0 0 100 100" width="90" height="90">
      <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10"/>
      <circle cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="10"
        strokeDasharray={`${score*circ} ${circ}`} strokeLinecap="round" transform="rotate(-90 50 50)"/>
      <text x="50" y="54" textAnchor="middle" fill={color} fontSize="18" fontWeight="800" fontFamily="Space Grotesk">{(score*100).toFixed(0)}%</text>
    </svg>
  )
}

const statusClass = s => s==='Өндіруде'?'active':s==='Азаюда'?'declining':'warning'

export default function ProblemDiagnosis() {
  const [selected, setSelected] = useState(WELLS[3])

  const getAlerts = w => {
    const a = []
    if (w.water_cut > 30) a.push({ type:'critical', icon:'💧', title:'Су Кесінділігі Жоғары', msg:`${w.water_cut}% — 30%-дан жоғары. Судан оқшаулау немесе жаңа ұңғыма ұсынылады.` })
    if (w.pressure < 6500) a.push({ type:'critical', icon:'📉', title:'Қысым Төмен', msg:`${w.pressure} PSI — маңызды төмен деңгей. Жасанды өрмегіш немесе газ айдау керек.` })
    if (w.production < 4000 && w.status==='Азаюда') a.push({ type:'warning', icon:'⬇️', title:'Өндіріс Азаюда', msg:`${w.production.toLocaleString()} БМТК — 4,000 шегінен төмен. Жөндеу жұмыстарын бағалау керек.` })
    if (w.health < 0.6) a.push({ type:'critical', icon:'🩺', title:'Ұңғыма Денсаулығы Маңызды', msg:`Индекс ${(w.health*100).toFixed(0)}% — шұғыл іс-шара қажет.` })
    if (w.issues.includes('Су кесінділігі жоғарылауда')) a.push({ type:'warning', icon:'📊', title:'Су Кесінділігі Тренді', msg:'Соңғы 30 күнде су кесінділігі жоғарылау тенденциясы байқалды.' })
    if (w.issues.includes('Су айдау қажет')) a.push({ type:'warning', icon:'💉', title:'Су Айдау Қажет', msg:'Резервуар қысымын ұстап тұру үшін су айдауды бастау ұсынылады.' })
    if (a.length===0) a.push({ type:'info', icon:'✅', title:'Ұңғыма Қалыпты', msg:'Ешкандай мәселе жоқ. Стандартты бақылауды жалғастырыңыз.' })
    return a
  }

  const alerts = getAlerts(selected)

  return (
    <div className="page fade-in">
      <div className="page-header">
        <h1>🩺 Ақаулықты Анықтау Жүйесі</h1>
        <p>AI арқылы өндіріс мәселелерін анықтау: қысым төмендеуі, бітелу, су енуі және өндіріс азаюы.</p>
      </div>

      <div className="grid-2" style={{gap:24}}>
        <div>
          <div className="card">
            <div className="card-title">🛢️ Ұңғыма Таңдау</div>
            {WELLS.map(w => (
              <div key={w.id} onClick={()=>setSelected(w)}
                style={{padding:'12px 14px',borderRadius:'var(--radius-sm)',cursor:'pointer',marginBottom:6,
                  border:`1px solid ${selected.id===w.id?'rgba(240,165,0,0.4)':'var(--border)'}`,
                  background:selected.id===w.id?'rgba(240,165,0,0.07)':'rgba(255,255,255,0.02)',
                  transition:'var(--transition)'}}>
                <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                  <div>
                    <div style={{fontWeight:600,fontSize:14,color:'var(--text-primary)'}}>{w.name}</div>
                    <div style={{fontSize:12,color:'var(--text-muted)'}}>{w.field} · {w.status}</div>
                  </div>
                  <div style={{textAlign:'right'}}>
                    <div style={{fontSize:11,color:w.health>=0.8?'#2ed573':w.health>=0.6?'#f0a500':'#ff4757',fontWeight:700}}>
                      {(w.health*100).toFixed(0)}%
                    </div>
                    {w.issues.length>0 && <div style={{fontSize:10,color:'var(--accent-red)'}}>{w.issues.length} мәселе</div>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{display:'flex',flexDirection:'column',gap:20}}>
          <div className="card">
            <div className="card-title">📋 {selected.name} — Денсаулық Есебі</div>
            <div style={{display:'flex',alignItems:'center',gap:24,marginBottom:16}}>
              <HealthRing score={selected.health} />
              <div>
                <div style={{fontSize:13,color:'var(--text-secondary)',marginBottom:6}}>Өндіріс: <b style={{color:'var(--text-primary)'}}>{selected.production.toLocaleString()} БМТК</b></div>
                <div style={{fontSize:13,color:'var(--text-secondary)',marginBottom:6}}>Қысым: <b style={{color:'var(--text-primary)'}}>{selected.pressure.toLocaleString()} PSI</b></div>
                <div style={{fontSize:13,color:'var(--text-secondary)',marginBottom:6}}>Су Кесінділігі: <b style={{color:selected.water_cut>30?'var(--accent-red)':'var(--text-primary)'}}>{selected.water_cut}%</b></div>
                <div style={{fontSize:13,color:'var(--text-secondary)'}}>Күйі: <span className={`badge ${statusClass(selected.status)}`}>{selected.status}</span></div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-title">⚠️ Анықталған Мәселелер мен Ескертулер</div>
            {alerts.map((a,i) => (
              <div key={i} className={`alert-item ${a.type}`}>
                <div className="alert-icon">{a.icon}</div>
                <div className="alert-content">
                  <div className="alert-title" style={{color:a.type==='critical'?'var(--accent-red)':a.type==='warning'?'var(--accent-primary)':'var(--accent-green)'}}>{a.title}</div>
                  <div className="alert-msg">{a.msg}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
