const RECS = [
  { id:'r001', field:'Теңіз кені', country:'Қазақстан', lat:45.47, lng:53.12, confidence:0.93, reserves:480, depth:5300, cost:42, roi:310, reason:'Антиклиналь жабылуы Sentinel-2 жылулық аномалиясымен расталды. Беріктік тексерілді.' },
  { id:'r002', field:'Сібір бассейні А', country:'Ресей', lat:60.15, lng:75.50, confidence:0.86, reserves:1200, depth:3750, cost:78, roi:520, reason:'Қумтастағы құрылымдық тұзақ спутник + гравитациялық аномалия арқылы анықталды. Каолинит балшықтары мұнайдың болуын көрсетеді.' },
  { id:'r003', field:'Батыс Африка З2', country:'Нигерия', lat:4.01, lng:5.45, confidence:0.79, reserves:650, depth:6100, cost:120, roi:280, reason:'Газ микросізгісі + сейсмикалық амплитуда vs. ауытқу талдауы терең су резервуарын болжайды.' },
]

export default function WellRecommendations() {
  return (
    <div className="page fade-in">
      <div className="page-header">
        <h1>🎯 Ұңғыма Ұсынымдар Жүйесі</h1>
        <p>AI болжамдарына негізделген оңтайлы бұрғылау орындары — геология, спутник және сенсор деректерінен.</p>
      </div>

      <div className="grid-auto" style={{marginBottom:28}}>
        {RECS.map((r) => (
          <div className="rec-card" key={r.id}>
            <div className="rec-header">
              <div>
                <div className="rec-location">📍 {r.lat.toFixed(3)}°, {r.lng.toFixed(3)}°</div>
                <div className="rec-country">🌍 {r.field} — {r.country}</div>
              </div>
              <div className="conf-badge">{(r.confidence*100).toFixed(0)}%</div>
            </div>

            <div className="rec-details">
              <div className="rec-detail-item">
                <div className="rec-detail-label">Болжамды Қорлар</div>
                <div className="rec-detail-value" style={{color:'var(--accent-primary)'}}>{r.reserves} млн бар.</div>
              </div>
              <div className="rec-detail-item">
                <div className="rec-detail-label">Мақсатты Тереңдік</div>
                <div className="rec-detail-value">{r.depth.toLocaleString()} м</div>
              </div>
              <div className="rec-detail-item">
                <div className="rec-detail-label">Бұрғылау Құны</div>
                <div className="rec-detail-value" style={{color:'var(--accent-red)'}}>${r.cost}М АҚШ$</div>
              </div>
              <div className="rec-detail-item">
                <div className="rec-detail-label">Болжамды ROI</div>
                <div className="rec-detail-value" style={{color:'var(--accent-green)'}}>{r.roi}%</div>
              </div>
            </div>

            <div className="rec-reason">{r.reason}</div>

            <div style={{marginTop:14}}>
              <div style={{fontSize:11,color:'var(--text-muted)',marginBottom:6}}>AI Сенімділігі</div>
              <div className="prob-bar" style={{height:8}}>
                <div className="prob-fill" style={{width:`${r.confidence*100}%`}}/>
              </div>
            </div>

            <div style={{marginTop:16,display:'flex',gap:8}}>
              <button style={{flex:1,padding:'8px',background:'var(--gradient-gold)',border:'none',borderRadius:'var(--radius-sm)',color:'#000',fontWeight:700,cursor:'pointer',fontSize:12}}>
                📋 Толық Есеп
              </button>
              <button style={{flex:1,padding:'8px',background:'rgba(30,144,255,0.1)',border:'1px solid rgba(30,144,255,0.3)',borderRadius:'var(--radius-sm)',color:'var(--accent-blue)',fontWeight:700,cursor:'pointer',fontSize:12}}>
                🗺️ Картада Көру
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-title">📊 Ұсынымдарды Салыстыру</div>
        <table className="data-table">
          <thead>
            <tr><th>Орналасуы</th><th>Сенімділік</th><th>Қорлар</th><th>Құны</th><th>ROI</th><th>Басымдық</th></tr>
          </thead>
          <tbody>
            {[...RECS].sort((a,b)=>b.roi-a.roi).map(r=>(
              <tr key={r.id}>
                <td style={{color:'#e8edf5',fontWeight:600}}>{r.field}</td>
                <td style={{color:'var(--accent-primary)',fontWeight:700}}>{(r.confidence*100).toFixed(0)}%</td>
                <td>{r.reserves} млн бар.</td>
                <td style={{color:'var(--accent-red)'}}>${r.cost}М</td>
                <td style={{color:'var(--accent-green)',fontWeight:700}}>{r.roi}%</td>
                <td><span className={`badge ${r.roi>400?'active':r.roi>300?'exploration':'warning'}`}>
                  {r.roi>400?'🔥 ЖОҒАРЫ':r.roi>300?'⭐ ОРТАША':'📌 СТАНДАРТ'}
                </span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
