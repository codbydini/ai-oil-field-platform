import { ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const generateData = () => {
  const data = []
  let val = 15000
  for (let i = -11; i <= 0; i++) {
    data.push({ month: `${i}ай`, bopd: Math.round(val + (Math.random()-0.5)*1000), type:'actual' })
    val *= 0.98
  }
  for (let i = 1; i <= 24; i++) {
    const base = Math.round(val * Math.pow(0.985, i))
    data.push({ month: `+${i}ай`, bopd: base, bopd_high: Math.round(base * 1.12), bopd_low: Math.round(base * 0.88), type:'forecast' })
  }
  return data
}

const DATA = generateData()
const forecastData = DATA.filter(d=>d.type==='forecast')

const WELLS = [
  { id:'w001', name:'Теңіз-А1', current:12400, decline:1.8 },
  { id:'w003', name:'Қашаған-Б3', current:18200, decline:1.2 },
  { id:'w004', name:'Теңіз-В7', current:3100, decline:3.5 },
  { id:'w005', name:'Гавар-Г12', current:31000, decline:0.8 },
]

export default function ProductionForecast() {
  const cumulativeForecast = forecastData.reduce((s,d)=>s+d.bopd*30,0)

  return (
    <div className="page fade-in">
      <div className="page-header">
        <h1>📈 Өндіріс Болжамы</h1>
        <p>ARIMA + Азайту Қисық Талдауы (DCA) гибридті моделі — 24 айлық өндіріс болжамы сенімділік аралығымен.</p>
      </div>

      <div className="kpi-grid" style={{marginBottom:28}}>
        <div className="kpi-card">
          <div className="kpi-icon gold">⛽</div>
          <div className="kpi-label">Ағымдағы Өндіріс</div>
          <div className="kpi-value">74.5К</div>
          <div className="kpi-sub">БМТК жиынтық</div>
          <span className="kpi-trend down">▼ 1.8% айлық</span>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon blue">📅</div>
          <div className="kpi-label">12 Айлық Болжам</div>
          <div className="kpi-value">61.2К</div>
          <div className="kpi-sub">БМТК болжамды</div>
          <span className="kpi-trend down">▼ DCA тренді</span>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon teal">📦</div>
          <div className="kpi-label">Жиынтық (24 ай)</div>
          <div className="kpi-value">{(cumulativeForecast/1e6).toFixed(1)}М</div>
          <div className="kpi-sub">баррель болжамы</div>
          <span className="kpi-trend neutral">Болжамды</span>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon purple">🤖</div>
          <div className="kpi-label">Модель Дәлдігі</div>
          <div className="kpi-value">92.4%</div>
          <div className="kpi-sub">тексеру жиынтығында</div>
          <span className="kpi-trend up">▲ R²=0.96</span>
        </div>
      </div>

      <div className="card" style={{marginBottom:24}}>
        <div className="card-title">📊 Өндіріс Тарихы және 24 Айлық Болжам</div>
        <ResponsiveContainer width="100%" height={340}>
          <ComposedChart data={DATA} margin={{top:10,right:20,bottom:5,left:0}}>
            <defs>
              <linearGradient id="confGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#1e90ff" stopOpacity={0.15}/>
                <stop offset="95%" stopColor="#1e90ff" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="month" tick={{fill:'#7a8599',fontSize:10}} interval={2} />
            <YAxis tick={{fill:'#7a8599',fontSize:10}} tickFormatter={v=>`${(v/1000).toFixed(0)}К`} />
            <Tooltip
              contentStyle={{background:'#0d1420',border:'1px solid rgba(255,255,255,0.07)',borderRadius:8,color:'#e8edf5',fontSize:12}}
              formatter={(val,name)=>[`${val?.toLocaleString()} БМТК`, name]}
            />
            <Legend wrapperStyle={{fontSize:12,color:'#7a8599'}} />
            <Area type="monotone" dataKey="bopd_high" fill="url(#confGrad)" stroke="none" name="Жоғарғы Баға" />
            <Area type="monotone" dataKey="bopd_low" fill="transparent" stroke="none" name="Төменгі Баға" />
            <Line type="monotone" dataKey="bopd" stroke="#f0a500" strokeWidth={2.5} dot={false} name="Өндіріс (БМТК)" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <div className="card-title">🛢️ Ұңғымалар Бойынша Болжам</div>
        <table className="data-table">
          <thead><tr><th>Ұңғыма</th><th>Ағымдағы БМТК</th><th>Айлық Азаю</th><th>12 Ай Болжам</th><th>Күйі</th></tr></thead>
          <tbody>
            {WELLS.map(w => {
              const forecast12m = Math.round(w.current * Math.pow(1-w.decline/100, 12))
              return (
                <tr key={w.id}>
                  <td style={{color:'#e8edf5',fontWeight:600}}>{w.name}</td>
                  <td style={{color:'var(--accent-primary)',fontWeight:700}}>{w.current.toLocaleString()}</td>
                  <td style={{color:'var(--accent-red)'}}>{w.decline}%</td>
                  <td style={{color:'var(--text-primary)',fontWeight:600}}>{forecast12m.toLocaleString()}</td>
                  <td><span className={`badge ${w.decline>2.5?'declining':w.decline>1.5?'warning':'active'}`}>
                    {w.decline>2.5?'⚠️ Маңызды':w.decline>1.5?'📉 Бақылау':'✅ Тұрақты'}
                  </span></td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
