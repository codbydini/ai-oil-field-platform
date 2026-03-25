import { useState } from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'

const FIELDS = [
  { id:'f001', name:'Теңіз', country:'ҚЗ', reserves:26000, recoverable:0.42, opex:14, capex:320, price:82, risk:'Төмен' },
  { id:'f002', name:'Қашаған', country:'ҚЗ', reserves:38000, recoverable:0.38, opex:18, capex:580, price:82, risk:'Орташа' },
  { id:'f003', name:'Гавар', country:'СА', reserves:170000, recoverable:0.55, opex:8, capex:980, price:82, risk:'Төмен' },
  { id:'f004', name:'Пермиан', country:'АҚШ', reserves:95000, recoverable:0.45, opex:22, capex:720, price:82, risk:'Төмен' },
]

const economize = (f, p=82) => {
  const rec = f.reserves * f.recoverable
  const revenue = rec * 1e6 * p / 1e9
  const opexTotal = rec * 1e6 * f.opex / 1e9
  const net = revenue - opexTotal - f.capex/1000
  const roi = (net / (f.capex/1000)) * 100
  const breakeven = f.opex + (f.capex * 1000) / (rec * 1e6)
  const irr = 18 + roi/8
  return { revenue, opexTotal, net, roi, breakeven, irr, rec }
}

const COLORS = ['#f0a500','#1e90ff','#00c9a7','#a855f7']

export default function EconomicAnalysis() {
  const [price, setPrice] = useState(82)
  const [selectedField, setSelectedField] = useState(FIELDS[0])

  const ec = economize(selectedField, price)

  const costBreakdown = [
    { name:'КАПЕКС', value: selectedField.capex },
    { name:'ОПЕКС (20ж)', value: Math.round(ec.opexTotal*1000) },
    { name:'Таза Пайда', value: Math.round(ec.net*1000) },
  ]

  const compareData = FIELDS.map(f => {
    const e = economize(f, price)
    return { name:f.name, ROI: Math.round(e.roi) }
  })

  const riskClass = r => r==='Төмен'?'active':r==='Орташа'?'warning':'declining'

  return (
    <div className="page fade-in">
      <div className="page-header">
        <h1>💰 Экономикалық Талдау Модулі</h1>
        <p>Бұрғылау шығындарын есептеу, пайдалылық моделі, NPV, IRR және инвестицияның қайтарымы.</p>
      </div>

      {/* Мұнай бағасы сырғытпасы */}
      <div className="card" style={{marginBottom:24}}>
        <div style={{display:'flex',alignItems:'center',gap:20,flexWrap:'wrap'}}>
          <div style={{flex:1}}>
            <div style={{fontSize:12,color:'var(--text-muted)',marginBottom:8}}>
              🛢️ Мұнай Бағасы Болжамы: <b style={{color:'var(--accent-primary)',fontSize:18}}>${price}/бар.</b>
            </div>
            <input type="range" min="30" max="150" value={price} onChange={e=>setPrice(+e.target.value)}
              style={{width:'100%',accentColor:'var(--accent-primary)'}}/>
            <div style={{display:'flex',justifyContent:'space-between',fontSize:11,color:'var(--text-muted)',marginTop:4}}>
              <span>$30</span><span>$90 (қазіргі)</span><span>$150</span>
            </div>
          </div>
          <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
            {FIELDS.map(f => (
              <button key={f.id} onClick={()=>setSelectedField(f)}
                style={{padding:'6px 14px',borderRadius:100,border:`1px solid ${selectedField.id===f.id?'rgba(240,165,0,0.5)':'var(--border)'}`,
                  background:selectedField.id===f.id?'rgba(240,165,0,0.12)':'transparent',color:selectedField.id===f.id?'var(--accent-primary)':'var(--text-secondary)',cursor:'pointer',fontSize:12,fontWeight:600}}>
                {f.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="kpi-grid" style={{marginBottom:24}}>
        {[
          { icon:'💵', label:'Жалпы Кіріс', value:`$${ec.revenue.toFixed(1)} млрд`, color:'var(--accent-primary)', trend:'▲' },
          { icon:'💸', label:'Жалпы ОПЕКС', value:`$${ec.opexTotal.toFixed(1)} млрд`, color:'var(--accent-red)', trend:null },
          { icon:'📈', label:'Таза Пайда', value:`$${ec.net.toFixed(1)} млрд`, color:'var(--accent-green)', trend:'▲ Оң' },
          { icon:'🎯', label:'ROI', value:`${ec.roi.toFixed(0)}%`, color:'var(--accent-teal)', trend:'▲' },
          { icon:'⚖️', label:'Кірімсіздік Бағасы', value:`$${ec.breakeven.toFixed(1)}/бар.`, color:'var(--accent-blue)', trend:null },
          { icon:'📊', label:'IRR', value:`${ec.irr.toFixed(1)}%`, color:'var(--accent-purple)', trend:'▲' },
        ].map(k => (
          <div className="kpi-card" key={k.label}>
            <div className="kpi-icon" style={{background:'rgba(255,255,255,0.04)'}}>{k.icon}</div>
            <div className="kpi-label">{k.label}</div>
            <div className="kpi-value" style={{color:k.color,fontSize:22}}>{k.value}</div>
            {k.trend && <span className="kpi-trend up">{k.trend}</span>}
          </div>
        ))}
      </div>

      <div className="grid-2" style={{marginBottom:24}}>
        <div className="card">
          <div className="card-title">🥧 Шығын vs Кіріс Бөлінісі</div>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={costBreakdown} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value" paddingAngle={4}>
                {costBreakdown.map((_,i)=><Cell key={i} fill={COLORS[i]} fillOpacity={0.85}/>)}
              </Pie>
              <Tooltip contentStyle={{background:'#0d1420',border:'1px solid rgba(255,255,255,0.07)',borderRadius:8,color:'#e8edf5',fontSize:12}}
                formatter={v=>[`$${v.toLocaleString()}М`,'']} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{display:'flex',gap:12,flexWrap:'wrap',justifyContent:'center'}}>
            {costBreakdown.map((d,i)=>(
              <div key={d.name} style={{display:'flex',alignItems:'center',gap:6,fontSize:12,color:'var(--text-secondary)'}}>
                <div style={{width:10,height:10,borderRadius:'50%',background:COLORS[i]}}/>
                {d.name}: ${d.value.toLocaleString()}М
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-title">📊 Кен Орны Бойынша ROI Салыстыру</div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={compareData} margin={{top:5,right:10,bottom:5,left:0}}>
              <CartesianGrid stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" tick={{fill:'#7a8599',fontSize:11}} />
              <YAxis tick={{fill:'#7a8599',fontSize:11}} tickFormatter={v=>`${v}%`} />
              <Tooltip contentStyle={{background:'#0d1420',border:'1px solid rgba(255,255,255,0.07)',borderRadius:8,color:'#e8edf5',fontSize:12}}
                formatter={v=>[`${v}%`,'ROI']} />
              <Bar dataKey="ROI" fill="#f0a500" radius={[4,4,0,0]} fillOpacity={0.85}>
                {compareData.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <div className="card-title">⚠️ Тәуекел Бағалауы</div>
        <table className="data-table">
          <thead><tr><th>Кен Орны</th><th>Геологиялық Тәуекел</th><th>Кірімсіздік $</th><th>Қалпына Келу Факторы</th><th>${price}/бар. Тиімділігі</th></tr></thead>
          <tbody>
            {FIELDS.map(f => {
              const e = economize(f, price)
              const viable = price > e.breakeven
              return (
                <tr key={f.id}>
                  <td style={{color:'#e8edf5',fontWeight:600}}>{f.name} ({f.country})</td>
                  <td><span className={`badge ${riskClass(f.risk)}`}>{f.risk}</span></td>
                  <td style={{color:'var(--accent-blue)',fontWeight:700}}>${e.breakeven.toFixed(1)}</td>
                  <td>{(f.recoverable*100).toFixed(0)}%</td>
                  <td><span className={`badge ${viable?'active':'declining'}`}>{viable?'✅ Тиімді':'❌ Шығынды'}</span></td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
