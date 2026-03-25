import { useLocation } from 'react-router-dom'

const titles = {
  '/': 'Басты Бет',
  '/satellite': 'Спутник Талдауы',
  '/geological': 'Геологиялық Талдау',
  '/ground-scanner': 'Жер Сканерін Интеграциялау',
  '/probability-map': 'Мұнай Ықтималдық Картасы',
  '/optimization': 'Кен Орнын Оңтайландыру',
  '/recommendations': 'Ұңғыма Ұсынымдары',
  '/diagnosis': 'Ақаулықты Анықтау',
  '/forecast': 'Өндіріс Болжамы',
  '/economics': 'Экономикалық Талдау',
  '/monitoring': 'Тікелей Бақылау',
}

export default function TopBar() {
  const { pathname } = useLocation()
  const title = titles[pathname] || 'AI Платформа'
  const now = new Date().toLocaleString('kk-KZ', {
    month: 'long', day: 'numeric', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })

  return (
    <header className="topbar">
      <div className="topbar-title">
        <span>{title}</span>
      </div>
      <div className="topbar-actions">
        <div className="topbar-chip">
          <div className="chip-dot" />
          Тікелей
        </div>
        <div className="topbar-chip">🛢️ WTI $82.14/бар.</div>
        <div className="topbar-chip">🕐 {now}</div>
      </div>
    </header>
  )
}
