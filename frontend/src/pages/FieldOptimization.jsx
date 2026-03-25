import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from 'recharts'

const WELLS = [
  { id:'w001', name:'Теңіз-А1', status:'Өндіруде', production:12400, capacity:18000, efficiency:68.9, health:0.91, waterCut:12.3, uptime:98.2 },
  { id:'w002', name:'Теңіз-А2', status:'Өндіруде', production:9800, capacity:15000, efficiency:65.3, health:0.85, waterCut:18.1, uptime:95.7 },
  { id:'w003', name:'Қашаған-Б3', status:'Өндіруде', production:18200, capacity:22000, efficiency:82.7, health:0.96, waterCut:5.7, uptime:99.1 },
  { id:'w004', name:'Теңіз-В7', status:'Азаюда', production:3100, capacity:12000, efficiency:25.8, health:0.54, waterCut:38.5, uptime:78.5 },
  { id:'w005', name:'Гавар-Г12', status:'Өндіруде', production:31000, capacity:40000, efficiency:77.5, health:0.78, waterCut:28.4, uptime:96.8 },
]

const getRecs = w => {
  const recs = []
  if (w.efficiency < 40) recs.push({ priority:'critical', text:'Жөндеу жұмыстары қажет — ынталандыру немесе қайта аяқтау' })
  if (w.waterCut > 30) recs.push({ priority:'warning', text:'Су оқшаулау немесе жаңа ұңғыма бұрғылauды бағалау' })
  if (w.efficiency < 70 && w.efficiency >= 40) recs.push({ priority:'warning', text:'Өндірісті арттыру үшін жасанды өрмегіш орнату' })
  if (w.health < 0.7) recs.push({ priority:'critical', text:'Техникалық қызмет шараларын дереу жоспарлаңыз' })
  if (w.uptime < 90) recs.push({ priority:'warning', text:'Жабдық сенімділігін жақсарту бағдарламасы' })
  if (recs.length === 0) recs.push({ priority:'ok', text:'Ұңғыма оңтайлы жұмыс жасауда — стандартты бақылауды жалғастырыңыз' })
  return recs
}

const RCOLOR = { critical:'var(--accent-red)', warning:'var(--accent-primary)', ok:'var(--accent-green)' }
const RICON = { critical:'🔴', warning:'🟡', ok:'🟢' }
const statusClass = s => s==='Өндіруде'?'active':s==='Азаюда'?'declining':'warning'

export default function FieldOptimization() {
  return (
    <div className="page fade-in">
      <div className="page-header">
        <h1>⚙️ Кен Орнын Оңтайландыру Модулі</h1>
        <p>AI негізіндегі өндіріс тиімділігі талдауы және бар ұңғымалар бойынша ұсынымдар.</p>
      </div>

      <div className="kpi-grid" style={{marginBottom:24}}>
        {[
          { icon:'⚡', label:'Орт. Тиімділік', value:`${(WELLS.reduce((s,w)=>s+w.efficiency,0)/WELLS.length).toFixed(1)}%`, color:'var(--accent-primary)' },
          { icon:'💧', label:'Орт. Су Кесінділігі', value:`${(WELLS.reduce((s,w)=>s+w.waterCut,0)/WELLS.length).toFixed(1)}%`, color:'var(--accent-blue)' },
          { icon:'⬆️', label:'Орт. Жұмыс Уақыты', value:`${(WELLS.reduce((s,w)=>s+w.uptime,0)/WELLS.length).toFixed(1)}%`, color:'var(--accent-green)' },
          { icon:'❌', label:'Маңызды Ұңғымалар', value:WELLS.filter(w=>w.health<0.65).length, color:'var(--accent-red)' },
        ].map(k=>(
          <div className="kpi-card" key={k.label}>
            <div className="kpi-icon" style={{background:'rgba(255,255,255,0.04)'}}>{k.icon}</div>
            <div className="kpi-label">{k.label}</div>
            <div className="kpi-value" style={{color:k.color}}>{k.value}</div>
          </div>
        ))}
      </div>

      <div style={{display:'flex',flexDirection:'column',gap:16,marginBottom:24}}>
        {WELLS.map(w => {
          const recs = getRecs(w)
          return (
            <div className="card" key={w.id}>
              <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:14,flexWrap:'wrap',gap:12}}>
                <div>
                  <div style={{fontFamily:'var(--font-display)',fontSize:16,fontWeight:700}}>{w.name}</div>
                  <div style={{fontSize:12,color:'var(--text-muted)',marginTop:2}}><span className={`badge ${statusClass(w.status)}`}>{w.status}</span></div>
                </div>
                <div style={{display:'flex',gap:20,flexWrap:'wrap'}}>
                  {[
                    ['Өндіріс',`${w.production.toLocaleString()} БМТК`,'var(--accent-primary)'],
                    ['Тиімділік',`${w.efficiency.toFixed(1)}%`, w.efficiency>=70?'var(--accent-green)':w.efficiency>=40?'var(--accent-primary)':'var(--accent-red)'],
                    ['Су Кесінділігі',`${w.waterCut}%`, w.waterCut>30?'var(--accent-red)':'var(--text-primary)'],
                    ['Жұмыс Уақыты',`${w.uptime}%`, w.uptime>=95?'var(--accent-green)':'var(--accent-primary)'],
                  ].map(([l,v,c])=>(
                    <div key={l} style={{textAlign:'center'}}>
                      <div style={{fontSize:11,color:'var(--text-muted)',marginBottom:2}}>{l}</div>
                      <div style={{fontSize:15,fontWeight:700,color:c}}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{marginBottom:12}}>
                <div style={{fontSize:11,color:'var(--text-muted)',marginBottom:4}}>Тиімділік ({w.production.toLocaleString()} / {w.capacity.toLocaleString()} БМТК қуаты)</div>
                <div className="prob-bar" style={{height:10}}>
                  <div className="prob-fill" style={{width:`${w.efficiency}%`,background:w.efficiency>=70?'var(--accent-green)':w.efficiency>=40?'#f0a500':'var(--accent-red)'}}/>
                </div>
              </div>

              <div style={{borderTop:'1px solid var(--border)',paddingTop:12}}>
                <div style={{fontSize:11,color:'var(--text-muted)',marginBottom:8}}>AI ҰСЫНЫМДАРЫ</div>
                {recs.map((r,i) => (
                  <div key={i} style={{display:'flex',alignItems:'flex-start',gap:8,marginBottom:6}}>
                    <span style={{fontSize:14,marginTop:1}}>{RICON[r.priority]}</span>
                    <span style={{fontSize:12,color:RCOLOR[r.priority]}}>{r.text}</span>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      <div className="card">
        <div className="card-title">🕸️ Ұңғыма Өнімділік Радары — Теңіз-В7 vs Қашаған-Б3</div>
        <ResponsiveContainer width="100%" height={300}>
          <RadarChart data={[
            { metric:'Тиімділік', A:25.8, B:82.7 },
            { metric:'Денсаулық', A:54, B:96 },
            { metric:'Жұмыс Уақыты', A:78.5, B:99.1 },
            { metric:'Су Қауіпсіздігі', A:61.5, B:94.3 },
            { metric:'Пайдалану', A:25.8, B:82.7 },
          ]}>
            <PolarGrid stroke="rgba(255,255,255,0.06)" />
            <PolarAngleAxis dataKey="metric" tick={{fill:'#7a8599',fontSize:11}} />
            <Radar name="Теңіз-В7" dataKey="A" stroke="#ff4757" fill="#ff4757" fillOpacity={0.2} />
            <Radar name="Қашаған-Б3" dataKey="B" stroke="#00c9a7" fill="#00c9a7" fillOpacity={0.2} />
            <Tooltip contentStyle={{background:'#0d1420',border:'1px solid rgba(255,255,255,0.07)',borderRadius:8,color:'#e8edf5',fontSize:12}} />
          </RadarChart>
        </ResponsiveContainer>
        <div style={{display:'flex',gap:20,justifyContent:'center',marginTop:8,fontSize:12}}>
          <div style={{display:'flex',alignItems:'center',gap:6,color:'var(--text-secondary)'}}><div style={{width:14,height:3,background:'#ff4757',borderRadius:2}}/> Теңіз-В7 (Маңызды)</div>
          <div style={{display:'flex',alignItems:'center',gap:6,color:'var(--text-secondary)'}}><div style={{width:14,height:3,background:'#00c9a7',borderRadius:2}}/> Қашаған-Б3 (Үздік)</div>
        </div>
      </div>
    </div>
  )
}
