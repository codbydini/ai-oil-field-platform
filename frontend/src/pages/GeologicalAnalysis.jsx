import { useState } from 'react'
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'

const ZONES = [
  { lat:45.47, lng:53.12, prob:0.93, type:'Антиклиналь', confidence:0.91 },
  { lat:45.41, lng:53.05, prob:0.87, type:'Құрылымдық тұзақ', confidence:0.85 },
  { lat:60.18, lng:75.55, prob:0.84, type:'Шөгінді бассейн', confidence:0.88 },
  { lat:45.65, lng:51.28, prob:0.82, type:'Тұз күмбезі', confidence:0.82 },
  { lat:31.88, lng:-102.44, prob:0.78, type:'Антиклиналь', confidence:0.80 },
  { lat:30.31, lng:47.70, prob:0.76, type:'Құрылымдық тұзақ', confidence:0.79 },
  { lat:4.05, lng:5.50, prob:0.72, type:'Терең су', confidence:0.74 },
  { lat:25.99, lng:49.35, prob:0.69, type:'Антиклиналь', confidence:0.88 },
]

const PATTERN_SCORES = [
  { name:'Антиклиналь Индексі', value:0.89, color:'#f0a500' },
  { name:'Шөгінді Бассейн', value:0.76, color:'#1e90ff' },
  { name:'Құрылымдық Тұзақ', value:0.83, color:'#00c9a7' },
  { name:'Жарылым Жақындығы', value:0.61, color:'#a855f7' },
  { name:'Тұз Күмбезі Индексі', value:0.54, color:'#e05f00' },
]

const zColor = p => p >= 0.85 ? '#f0a500' : p >= 0.75 ? '#1e90ff' : '#00c9a7'

export default function GeologicalAnalysis() {
  const [selected, setSelected] = useState(ZONES[0])
  const scatterData = ZONES.map(z => ({ x: z.lng, y: z.lat, prob: z.prob, type: z.type }))

  return (
    <div className="page fade-in">
      <div className="page-header">
        <h1>🗺️ AI Геологиялық Талдау Модулі</h1>
        <p>GeoNet-v2.1 терең оқыту моделі — антиклинальдар, шөгінді бассейндер және құрылымдық тұзақтарды анықтайды.</p>
      </div>

      <div className="card" style={{marginBottom:24,background:'linear-gradient(135deg,rgba(240,165,0,0.08),rgba(0,0,0,0))'}}>
        <div style={{display:'flex',alignItems:'center',gap:20,flexWrap:'wrap'}}>
          <div style={{fontSize:48}}>🤖</div>
          <div style={{flex:1}}>
            <div style={{fontFamily:'var(--font-display)',fontSize:18,fontWeight:700,marginBottom:4}}>GeoNet-v2.1</div>
            <div style={{fontSize:13,color:'var(--text-secondary)',marginBottom:8}}>ResNet50 + Transformer декодері | 47,000 геологиялық жазбада оқытылды</div>
            <div style={{display:'flex',gap:12,flexWrap:'wrap'}}>
              {[['Дәлдік','94.2%'],['F1-Ұпай','0.931'],['AUC-ROC','0.978'],['Аймақтар','1,284']].map(([l,v])=>(
                <div key={l} style={{padding:'4px 14px',background:'rgba(240,165,0,0.10)',borderRadius:100,fontSize:12}}>
                  <span style={{color:'var(--text-muted)'}}>{l}: </span><span style={{color:'var(--accent-primary)',fontWeight:700}}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid-2" style={{marginBottom:24}}>
        <div className="card">
          <div className="card-title">📊 Геологиялық Үлгі Ұпайлары</div>
          {PATTERN_SCORES.map(p => (
            <div key={p.name} style={{marginBottom:16}}>
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:6}}>
                <span style={{fontSize:13,color:'var(--text-secondary)'}}>{p.name}</span>
                <span style={{fontSize:13,fontWeight:700,color:p.color}}>{(p.value*100).toFixed(0)}%</span>
              </div>
              <div className="prob-bar" style={{height:8}}>
                <div className="prob-fill" style={{width:`${p.value*100}%`,background:p.color}}/>
              </div>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="card-title">🎯 Жиынтық Мұнай Ықтималдығы</div>
          <div style={{textAlign:'center',padding:'20px 0'}}>
            <svg viewBox="0 0 140 140" width="140" height="140" style={{margin:'0 auto',display:'block'}}>
              <circle cx="70" cy="70" r="58" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="12"/>
              <circle cx="70" cy="70" r="58" fill="none" stroke="#f0a500" strokeWidth="12"
                strokeDasharray={`${0.88*2*Math.PI*58} ${2*Math.PI*58}`}
                strokeLinecap="round" transform="rotate(-90 70 70)"/>
              <text x="70" y="68" textAnchor="middle" fill="#e8edf5" fontSize="24" fontWeight="800" fontFamily="Space Grotesk">88%</text>
              <text x="70" y="84" textAnchor="middle" fill="#7a8599" fontSize="10">ықтималдық</text>
            </svg>
            <div style={{marginTop:16,fontSize:14,fontWeight:700,color:'var(--accent-primary)'}}>ЖОҒАРЫ БАСЫМДЫҚТЫ АЙМАҚ</div>
            <div style={{fontSize:12,color:'var(--text-muted)',marginTop:4}}>Сейсмикалық зерттеу ұсынылады</div>
          </div>
        </div>
      </div>

      <div className="card" style={{marginBottom:24}}>
        <div className="card-title">📌 Болжамды Геологиялық Аймақтар</div>
        <table className="data-table">
          <thead>
            <tr><th>#</th><th>Координаттар</th><th>Түрі</th><th>Ықтималдық</th><th>Сенімділік</th></tr>
          </thead>
          <tbody>
            {ZONES.map((z,i) => (
              <tr key={i} onClick={()=>setSelected(z)} style={{cursor:'pointer'}}>
                <td style={{color:'#e8edf5',fontWeight:600}}>Аймақ {String(i+1).padStart(2,'0')}</td>
                <td style={{fontFamily:'monospace',fontSize:12}}>{z.lat.toFixed(3)}, {z.lng.toFixed(3)}</td>
                <td><span className="badge exploration">{z.type}</span></td>
                <td>
                  <div style={{display:'flex',alignItems:'center',gap:8}}>
                    <div className="prob-bar" style={{width:80}}>
                      <div className="prob-fill" style={{width:`${z.prob*100}%`,background:zColor(z.prob)}}/>
                    </div>
                    <span style={{color:zColor(z.prob),fontWeight:700,fontSize:12}}>{(z.prob*100).toFixed(0)}%</span>
                  </div>
                </td>
                <td style={{color:'var(--accent-teal)',fontWeight:600}}>{(z.confidence*100).toFixed(0)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <div className="card-title">🔵 Аймақтардың Кеңістіктік Таралуы (Ендік/Бойлық)</div>
        <ResponsiveContainer width="100%" height={280}>
          <ScatterChart margin={{top:10,right:20,bottom:10,left:0}}>
            <CartesianGrid stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="x" name="Бойлық" tick={{fill:'#7a8599',fontSize:11}} />
            <YAxis dataKey="y" name="Ендік" tick={{fill:'#7a8599',fontSize:11}} />
            <Tooltip cursor={{fill:'rgba(255,255,255,0.04)'}}
              contentStyle={{background:'#0d1420',border:'1px solid rgba(255,255,255,0.07)',borderRadius:8,color:'#e8edf5',fontSize:12}}
              formatter={(val,name,props)=>[`${props.payload.type} — ${(props.payload.prob*100).toFixed(0)}%`,'']}
            />
            <Scatter data={scatterData}>
              {scatterData.map((d,i) => <Cell key={i} fill={zColor(d.prob)} fillOpacity={0.8} />)}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
