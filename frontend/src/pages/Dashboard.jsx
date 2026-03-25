import { useState, useEffect } from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup, ZoomControl } from 'react-leaflet'

const FIELDS = [
  { id:'f001', name:'Теңіз кені', country:'Қазақстан', lat:45.45, lng:53.08, prob:0.97, status:'Белсенді', reserves:26000, depth:5500 },
  { id:'f002', name:'Қашаған кені', country:'Қазақстан', lat:45.61, lng:51.21, prob:0.95, status:'Белсенді', reserves:38000, depth:4900 },
  { id:'f003', name:'Гавар кені', country:'Сауд Арабиясы', lat:25.97, lng:49.28, prob:0.99, status:'Белсенді', reserves:170000, depth:2100 },
  { id:'f004', name:'Пермиан бас.', country:'АҚШ', lat:31.83, lng:-102.5, prob:0.93, status:'Белсенді', reserves:95000, depth:3200 },
  { id:'f005', name:'Румайла кені', country:'Ирак', lat:30.27, lng:47.63, prob:0.96, status:'Белсенді', reserves:17800, depth:2800 },
  { id:'f006', name:'Қарашығанақ', country:'Қазақстан', lat:51.56, lng:53.63, prob:0.91, status:'Белсенді', reserves:9000, depth:4500 },
  { id:'f007', name:'Сібір бассейні А', country:'Ресей', lat:60.12, lng:75.44, prob:0.88, status:'Барлау', reserves:null, depth:3800 },
  { id:'f008', name:'Батыс Африка З2', country:'Нигерия', lat:3.98, lng:5.42, prob:0.82, status:'Барлау', reserves:null, depth:6200 },
]

const WELLS = [
  { id:'w001', name:'Теңіз-А1', lat:45.46, lng:53.09, production:12400, health:0.91, status:'Өндіруде' },
  { id:'w002', name:'Теңіз-А2', lat:45.44, lng:53.07, production:9800, health:0.85, status:'Өндіруде' },
  { id:'w003', name:'Қашаған-Б3', lat:45.62, lng:51.22, production:18200, health:0.96, status:'Өндіруде' },
  { id:'w004', name:'Теңіз-В7', lat:45.43, lng:53.11, production:3100, health:0.54, status:'Азаюда' },
  { id:'w005', name:'Гавар-Г12', lat:25.96, lng:49.29, production:31000, health:0.78, status:'Өндіруде' },
]

function probColor(p) {
  if (p >= 0.9) return '#f0a500'
  if (p >= 0.75) return '#e05f00'
  if (p >= 0.6) return '#1e90ff'
  return '#7a8599'
}

const statusClass = s => s === 'Белсенді' ? 'active' : s === 'Барлау' ? 'exploration' : 'declining'

export default function Dashboard() {
  const totalProduction = WELLS.reduce((s,w) => s + w.production, 0)
  const activeFields = FIELDS.filter(f => f.status === 'Белсенді').length
  const alertWells = WELLS.filter(w => w.health < 0.7).length

  return (
    <div className="page fade-in">
      <div className="page-header">
        <h1>🌍 Жаһандық Операциялар Бақылау Тақтасы</h1>
        <p>Барлау, өндіріс және AI болжамдарының нақты уақыттағы шолуы.</p>
      </div>

      {/* KPI карталар */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon gold">🛢️</div>
          <div className="kpi-label">Жалпы Өндіріс</div>
          <div className="kpi-value">{(totalProduction/1000).toFixed(1)}К</div>
          <div className="kpi-sub">БМТК барлық ұңғымалардан</div>
          <span className="kpi-trend up">▲ 3.2%</span>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon teal">🌐</div>
          <div className="kpi-label">Белсенді Мұнай Кендері</div>
          <div className="kpi-value">{activeFields}</div>
          <div className="kpi-sub">{FIELDS.length} кеннің ішінде</div>
          <span className="kpi-trend neutral">Тұрақты</span>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon blue">🔍</div>
          <div className="kpi-label">Барлау Аймақтары</div>
          <div className="kpi-value">{FIELDS.filter(f=>f.status==='Барлау').length}</div>
          <div className="kpi-sub">AI талдауда</div>
          <span className="kpi-trend up">▲ Жаңа</span>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon red">⚠️</div>
          <div className="kpi-label">Назар Керек Ұңғымалар</div>
          <div className="kpi-value">{alertWells}</div>
          <div className="kpi-sub">денсаулық индексі &lt; 70%</div>
          <span className="kpi-trend down">▼ Маңызды</span>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon purple">🤖</div>
          <div className="kpi-label">AI Болжамдар</div>
          <div className="kpi-value">1,284</div>
          <div className="kpi-sub">геологиялық аймақ талданды</div>
          <span className="kpi-trend up">▲ 12% айлық</span>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon green">💰</div>
          <div className="kpi-label">Болжамды Қорлар</div>
          <div className="kpi-value">356 млрд</div>
          <div className="kpi-sub">баррель барлық кендерде</div>
          <span className="kpi-trend neutral">Расталған</span>
        </div>
      </div>

      {/* Әлем картасы */}
      <div className="card" style={{marginBottom: 24}}>
        <div className="card-title">🗺️ Интерактивті Жаһандық Мұнай Кендері Картасы</div>
        <div className="map-container">
          <MapContainer
            center={[30, 45]}
            zoom={3}
            style={{height:'100%',width:'100%', background:'#080c14'}}
            zoomControl={false}
          >
            <ZoomControl position="bottomright" />
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              attribution='&copy; CartoDB'
            />
            {FIELDS.map(f => (
              <CircleMarker
                key={f.id}
                center={[f.lat, f.lng]}
                radius={f.prob * 18 + 6}
                pathOptions={{ color: probColor(f.prob), fillColor: probColor(f.prob), fillOpacity: 0.6, weight: 2 }}
              >
                <Popup>
                  <div style={{background:'#0d1420',color:'#e8edf5',border:'1px solid rgba(255,255,255,0.07)',borderRadius:8,padding:'12px 16px',minWidth:200}}>
                    <div style={{fontWeight:700,fontSize:14,marginBottom:4}}>{f.name}</div>
                    <div style={{fontSize:12,color:'#7a8599',marginBottom:8}}>{f.country}</div>
                    <div style={{fontSize:12,marginBottom:4}}>🔥 Ықтималдық: <b style={{color:'#f0a500'}}>{(f.prob*100).toFixed(0)}%</b></div>
                    <div style={{fontSize:12,marginBottom:4}}>📊 Күй: {f.status}</div>
                    {f.reserves && <div style={{fontSize:12}}>⛽ Қорлар: {(f.reserves/1000).toFixed(0)} млрд бар.</div>}
                  </div>
                </Popup>
              </CircleMarker>
            ))}
            {WELLS.map(w => (
              <CircleMarker
                key={w.id}
                center={[w.lat, w.lng]}
                radius={5}
                pathOptions={{ color: w.health < 0.6 ? '#ff4757' : '#2ed573', fillColor: w.health < 0.6 ? '#ff4757' : '#2ed573', fillOpacity: 0.9, weight: 1 }}
              >
                <Popup>
                  <div style={{background:'#0d1420',color:'#e8edf5',border:'1px solid rgba(255,255,255,0.07)',borderRadius:8,padding:'10px 14px'}}>
                    <div style={{fontWeight:700}}>{w.name}</div>
                    <div style={{fontSize:12,color:'#7a8599'}}>{w.status}</div>
                    <div style={{fontSize:12,marginTop:4}}>⛽ {w.production.toLocaleString()} БМТК</div>
                    <div style={{fontSize:12}}>💚 Денсаулық: {(w.health*100).toFixed(0)}%</div>
                  </div>
                </Popup>
              </CircleMarker>
            ))}
          </MapContainer>
        </div>
        <div style={{display:'flex',gap:16,marginTop:14,flexWrap:'wrap'}}>
          {[['#f0a500','Жоғары (≥90%)'],['#e05f00','Орта-жоғары (75-90%)'],['#1e90ff','Орта (60-75%)'],['#2ed573','Белсенді ұңғыма'],['#ff4757','Маңызды ұңғыма']].map(([c,l])=>(
            <div key={l} style={{display:'flex',alignItems:'center',gap:6,fontSize:12,color:'#7a8599'}}>
              <div style={{width:10,height:10,borderRadius:'50%',background:c}}/>
              {l}
            </div>
          ))}
        </div>
      </div>

      {/* Кендер кестесі */}
      <div className="card">
        <div className="card-title">📋 Мұнай Кендеріне Шолу</div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Кен Атауы</th><th>Мемлекет</th><th>AI Ықтималдығы</th><th>Күйі</th><th>Қорлар (млрд бар.)</th><th>Тереңдік (м)</th>
            </tr>
          </thead>
          <tbody>
            {FIELDS.map(f => (
              <tr key={f.id}>
                <td style={{color:'#e8edf5',fontWeight:600}}>{f.name}</td>
                <td>{f.country}</td>
                <td>
                  <div style={{display:'flex',alignItems:'center',gap:8}}>
                    <div className="prob-bar" style={{width:80,flex:'none'}}>
                      <div className="prob-fill" style={{width:`${f.prob*100}%`}}/>
                    </div>
                    <span style={{fontSize:12,color:'#f0a500',fontWeight:600}}>{(f.prob*100).toFixed(0)}%</span>
                  </div>
                </td>
                <td><span className={`badge ${statusClass(f.status)}`}>{f.status}</span></td>
                <td style={{color:'#e8edf5'}}>{f.reserves ? (f.reserves/1000).toFixed(0)+' млрд' : '—'}</td>
                <td>{f.depth?.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
