import { useState } from 'react'

const DEFAULT = { lat: 45.45, lng: 53.08 }

const MOCK = {
  source: 'Sentinel-2 MSI (10м) + Landsat-9 OLI/TIRS',
  acquisition_date: '2026-03-20',
  spectral_bands: { B2_Көк: 0.0821, B4_Қызыл: 0.1243, B8_ЖЖИ: 0.4312, B11_КЩИР1: 0.1876, B12_КЩИР2: 0.1102 },
  indicators: {
    thermal_anomaly_index: 0.784,
    soil_hydrocarbon_index: 0.652,
    surface_deformation_cm: 4.2,
    ndvi_anomaly_score: 0.591,
    clay_mineral_index: 0.713,
  },
  cloud_cover_pct: 8.3,
  oil_surface_probability: 0.71,
  processing_pipeline: [
    'Атмосфералық түзету (Sen2Cor)',
    'Бұлт маскасы',
    'Спектрлік индекс есептеу',
    'ML жіктеу (U-Net сегментация)',
    'Аномалия ыстық нүктелерін анықтау',
  ],
}

export default function SatelliteAnalysis() {
  const [lat, setLat] = useState(DEFAULT.lat)
  const [lng, setLng] = useState(DEFAULT.lng)
  const [data, setData] = useState(MOCK)
  const [loading, setLoading] = useState(false)

  async function analyze() {
    setLoading(true)
    try {
      const res = await fetch(`/api/satellite/analyze?lat=${lat}&lng=${lng}`)
      const json = await res.json()
      setData(json)
    } catch { }
    setLoading(false)
  }

  const indicators = data?.indicators || {}
  const bands = data?.spectral_bands || {}

  return (
    <div className="page fade-in">
      <div className="page-header">
        <h1>🛰️ Спутник Талдауы Модулі</h1>
        <p>Sentinel-2 және Landsat-9 суреттерін өңдеу — жылулық аномалия және беткі мұнай белгілерін анықтау.</p>
      </div>

      {/* Координаттар */}
      <div className="card" style={{marginBottom:24}}>
        <div className="card-title">📍 Координаттар Енгізу</div>
        <div style={{display:'flex',gap:16,alignItems:'flex-end',flexWrap:'wrap'}}>
          <div>
            <div style={{fontSize:12,color:'var(--text-muted)',marginBottom:6}}>Ендік</div>
            <input type="number" value={lat} onChange={e=>setLat(+e.target.value)} step="0.1"
              style={{background:'rgba(255,255,255,0.05)',border:'1px solid var(--border)',borderRadius:'var(--radius-sm)',color:'var(--text-primary)',padding:'8px 14px',fontSize:14,width:140}} />
          </div>
          <div>
            <div style={{fontSize:12,color:'var(--text-muted)',marginBottom:6}}>Бойлық</div>
            <input type="number" value={lng} onChange={e=>setLng(+e.target.value)} step="0.1"
              style={{background:'rgba(255,255,255,0.05)',border:'1px solid var(--border)',borderRadius:'var(--radius-sm)',color:'var(--text-primary)',padding:'8px 14px',fontSize:14,width:140}} />
          </div>
          <button onClick={analyze} disabled={loading}
            style={{padding:'8px 22px',background:'var(--gradient-gold)',border:'none',borderRadius:'var(--radius-sm)',color:'#000',fontWeight:700,cursor:'pointer',fontSize:14}}>
            {loading ? '⏳ Талдануда...' : '🛰️ Талдау'}
          </button>
        </div>
      </div>

      <div className="grid-2" style={{marginBottom:24}}>
        <div className="card">
          <div className="card-title">🔥 Мұнай Беткі Ықтималдығы</div>
          <div style={{textAlign:'center',padding:'24px 0'}}>
            <div style={{fontSize:72,fontFamily:'var(--font-display)',fontWeight:800,color:'var(--accent-primary)',lineHeight:1}}>
              {data ? (data.oil_surface_probability*100).toFixed(0) : '--'}%
            </div>
            <div style={{color:'var(--text-secondary)',marginTop:8,fontSize:14}}>
              {data?.oil_surface_probability >= 0.7 ? '🟢 ЖОҒАРЫ ЫҚТИМАЛДЫҚ' : data?.oil_surface_probability >= 0.5 ? '🟡 ОРТАША' : '🔴 ТӨМЕН'}
            </div>
            <div style={{fontSize:12,color:'var(--text-muted)',marginTop:4}}>{data?.source}</div>
            <div style={{fontSize:12,color:'var(--text-muted)'}}>Алынды: {data?.acquisition_date} | ☁️ {data?.cloud_cover_pct}%</div>
          </div>
        </div>

        <div className="card">
          <div className="card-title">🌈 Спектрлік Жолақ Мәндері</div>
          {Object.entries(bands).map(([band, val]) => (
            <div key={band} style={{marginBottom:12}}>
              <div style={{display:'flex',justifyContent:'space-between',fontSize:12,marginBottom:4}}>
                <span style={{color:'var(--text-secondary)'}}>{band.replace('_',' ')}</span>
                <span style={{color:'var(--text-primary)',fontWeight:600}}>{val.toFixed(4)}</span>
              </div>
              <div className="prob-bar"><div className="prob-fill blue" style={{width:`${val*300}%`}}/></div>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{marginBottom:24}}>
        <div className="card-title">📊 Беткі Индикаторлар</div>
        <div className="sensor-grid">
          {[
            { name:'Жылулық Аномалия', key:'thermal_anomaly_index', color:'var(--accent-primary)' },
            { name:'Топырақ Көмірсутегі', key:'soil_hydrocarbon_index', color:'var(--accent-secondary)' },
            { name:'Бет Деформациясы', key:'surface_deformation_cm', color:'var(--accent-blue)', unit:'см' },
            { name:'NDVI Аномалиясы', key:'ndvi_anomaly_score', color:'var(--accent-teal)' },
            { name:'Саз Минерал Индексі', key:'clay_mineral_index', color:'var(--accent-purple)' },
          ].map(ind => (
            <div className="sensor-card" key={ind.key}>
              <div className="sensor-name">{ind.name}</div>
              <div className="sensor-value" style={{color:ind.color}}>
                {typeof indicators[ind.key] === 'number' ? indicators[ind.key].toFixed(3) : '--'}
              </div>
              <div className="sensor-unit">{ind.unit || 'индекс'}</div>
              <div className="prob-bar"><div className="prob-fill" style={{width:`${(indicators[ind.key]||0)*100}%`,background:ind.color}}/></div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-title">⚙️ Өңдеу Конвейері</div>
        <div style={{display:'flex',flexDirection:'column',gap:10}}>
          {(data?.processing_pipeline || []).map((step, i) => (
            <div key={i} style={{display:'flex',alignItems:'center',gap:14}}>
              <div style={{width:28,height:28,borderRadius:'50%',background:'var(--gradient-gold)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:12,fontWeight:700,color:'#000',flexShrink:0}}>{i+1}</div>
              <div style={{flex:1,padding:'10px 14px',background:'rgba(255,255,255,0.03)',borderRadius:'var(--radius-sm)',fontSize:13,color:'var(--text-secondary)'}}>{step}</div>
              <div style={{color:'var(--accent-green)',fontSize:18}}>✓</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
