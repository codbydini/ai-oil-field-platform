import { MapContainer, TileLayer, CircleMarker, Popup, ZoomControl } from 'react-leaflet'

const PROB_POINTS = [
  {lat:45.45,lng:53.08,p:0.97},{lat:45.61,lng:51.21,p:0.95},{lat:25.97,lng:49.28,p:0.99},
  {lat:31.83,lng:-102.5,p:0.93},{lat:30.27,lng:47.63,p:0.96},{lat:51.56,lng:53.63,p:0.91},
  {lat:60.12,lng:75.44,p:0.88},{lat:3.98,lng:5.42,p:0.82},{lat:29.5,lng:47.5,p:0.90},
  {lat:56.0,lng:43.0,p:0.85},{lat:20.0,lng:58.0,p:0.88},{lat:-8.0,lng:-35.0,p:0.72},
  {lat:45.47,lng:53.12,p:0.93},{lat:45.41,lng:53.05,p:0.87},{lat:60.18,lng:75.55,p:0.84},
  {lat:45.65,lng:51.28,p:0.82},{lat:31.88,lng:-102.44,p:0.78},{lat:4.05,lng:5.50,p:0.72},
  {lat:25.99,lng:49.35,p:0.69},{lat:47.5,lng:55.0,p:0.75},{lat:36.0,lng:44.0,p:0.80},
  {lat:52.0,lng:78.0,p:0.73},{lat:13.5,lng:44.5,p:0.68},{lat:-15.0,lng:23.0,p:0.60},
]

const pColor = p => {
  if (p>=0.90) return '#f0a500'
  if (p>=0.80) return '#e05f00'
  if (p>=0.70) return '#1e90ff'
  return '#00c9a7'
}

const stats = {
  high: PROB_POINTS.filter(p=>p.p>=0.9).length,
  medium: PROB_POINTS.filter(p=>p.p>=0.7&&p.p<0.9).length,
  low: PROB_POINTS.filter(p=>p.p<0.7).length,
}

export default function ProbabilityMap() {
  return (
    <div className="page fade-in">
      <div className="page-header">
        <h1>🔥 Мұнай Ықтималдық Картасы</h1>
        <p>Спутник, геологиялық деректер және жер сенсорларынан AI болжамдарының жиынтық картасы.</p>
      </div>

      <div className="kpi-grid" style={{marginBottom:24}}>
        <div className="kpi-card">
          <div className="kpi-icon gold">🔥</div>
          <div className="kpi-label">Жоғары Ықтималды Аймақтар</div>
          <div className="kpi-value">{stats.high}</div>
          <div className="kpi-sub">≥ 90% — Бұрғылау Басымдығы</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon blue">🔵</div>
          <div className="kpi-label">Орташа Ықтималдық</div>
          <div className="kpi-value">{stats.medium}</div>
          <div className="kpi-sub">70–90% — Тексеру керек</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon teal">🟢</div>
          <div className="kpi-label">Төмен Ықтималдық</div>
          <div className="kpi-value">{stats.low}</div>
          <div className="kpi-sub">&lt; 70% — Бақылау ғана</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon purple">🌍</div>
          <div className="kpi-label">Жалпы Нүктелер</div>
          <div className="kpi-value">{PROB_POINTS.length}</div>
          <div className="kpi-sub">AI талдауынан алынды</div>
        </div>
      </div>

      <div className="card" style={{marginBottom:24}}>
        <div className="card-title">🗺️ Жаһандық Мұнай Ықтималдық Жылу Картасы</div>
        <div className="map-container" style={{height:540}}>
          <MapContainer center={[30,30]} zoom={2} style={{height:'100%',width:'100%'}} zoomControl={false}>
            <ZoomControl position="bottomright" />
            <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" attribution="CartoDB" />
            {PROB_POINTS.map((pt,i) => (
              <CircleMarker key={i} center={[pt.lat,pt.lng]}
                radius={pt.p * 24 + 4}
                pathOptions={{ color: pColor(pt.p), fillColor: pColor(pt.p), fillOpacity: 0.55, weight: 1.5 }}>
                <Popup>
                  <div style={{background:'#0d1420',color:'#e8edf5',borderRadius:8,padding:'10px 14px',minWidth:160,border:'1px solid rgba(255,255,255,0.07)'}}>
                    <div style={{fontWeight:700,marginBottom:4}}>{pt.lat.toFixed(3)}°, {pt.lng.toFixed(3)}°</div>
                    <div style={{fontSize:13}}>🔥 Ықтималдық: <b style={{color:pColor(pt.p)}}>{(pt.p*100).toFixed(0)}%</b></div>
                    <div style={{fontSize:11,color:'#7a8599',marginTop:4}}>AI Жиынтық Ұпай</div>
                  </div>
                </Popup>
              </CircleMarker>
            ))}
          </MapContainer>
        </div>
        <div style={{display:'flex',gap:20,marginTop:14,flexWrap:'wrap'}}>
          {[['#f0a500','≥ 90% (Жоғары)'],['#e05f00','80–90% (Орта-Жоғары)'],['#1e90ff','70–80% (Орта)'],['#00c9a7','< 70% (Төмен)']].map(([c,l])=>(
            <div key={l} style={{display:'flex',alignItems:'center',gap:6,fontSize:12,color:'#7a8599'}}>
              <div style={{width:12,height:12,borderRadius:'50%',background:c,opacity:0.8}}/>{l}
            </div>
          ))}
          <div style={{fontSize:11,color:'var(--text-muted)',marginLeft:'auto'}}>Дөңгелек өлшемі = салыстырмалы ықтималдық</div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">📋 Ең Жақсы Ықтималды Аймақтар</div>
        <table className="data-table">
          <thead><tr><th>#</th><th>Координаттар</th><th>Ықтималдық</th><th>Деңгей</th></tr></thead>
          <tbody>
            {[...PROB_POINTS].sort((a,b)=>b.p-a.p).slice(0,10).map((pt,i)=>(
              <tr key={i}>
                <td style={{color:'var(--accent-primary)',fontWeight:700}}>{i+1}</td>
                <td style={{fontFamily:'monospace',fontSize:12}}>{pt.lat.toFixed(3)}°, {pt.lng.toFixed(3)}°</td>
                <td>
                  <div style={{display:'flex',alignItems:'center',gap:8}}>
                    <div className="prob-bar" style={{width:100}}>
                      <div className="prob-fill" style={{width:`${pt.p*100}%`,background:pColor(pt.p)}}/>
                    </div>
                    <b style={{color:pColor(pt.p),fontSize:13}}>{(pt.p*100).toFixed(0)}%</b>
                  </div>
                </td>
                <td><span className="badge" style={{background:`${pColor(pt.p)}18`,color:pColor(pt.p)}}>
                  {pt.p>=0.9?'ЖОҒАРЫ':pt.p>=0.7?'ОРТА':'ТӨМЕН'}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
