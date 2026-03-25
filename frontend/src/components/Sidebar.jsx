import { NavLink } from 'react-router-dom'

const navSections = [
  {
    title: 'Шолу',
    items: [
      { path: '/', icon: '🌍', label: 'Басты Бет' },
    ],
  },
  {
    title: 'Барлау',
    items: [
      { path: '/satellite', icon: '🛰️', label: 'Спутник Талдауы' },
      { path: '/geological', icon: '🗺️', label: 'Геологиялық Талдау' },
      { path: '/ground-scanner', icon: '📡', label: 'Жер Сканері' },
      { path: '/probability-map', icon: '🔥', label: 'Мұнай Ықтималдық Картасы' },
    ],
  },
  {
    title: 'Операциялар',
    items: [
      { path: '/optimization', icon: '⚙️', label: 'Кен Орнын Оңтайландыру' },
      { path: '/recommendations', icon: '🎯', label: 'Ұңғыма Ұсынымдары' },
      { path: '/diagnosis', icon: '🩺', label: 'Ақаулықты Анықтау' },
    ],
  },
  {
    title: 'Интеллект',
    items: [
      { path: '/forecast', icon: '📈', label: 'Өндіріс Болжамы' },
      { path: '/economics', icon: '💰', label: 'Экономикалық Талдау' },
      { path: '/monitoring', icon: '📊', label: 'Тікелей Бақылау' },
    ],
  },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">⛽</div>
        <h2>AI Мұнай Кені<br />Оңтайландыру</h2>
        <span>Платформа v1.0</span>
      </div>
      <nav className="sidebar-nav">
        {navSections.map(section => (
          <div key={section.title}>
            <div className="nav-section-title">{section.title}</div>
            {section.items.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.label}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div className="status-badge">
          <div className="status-dot" />
          <span>Барлық жүйелер жұмыста</span>
        </div>
      </div>
    </aside>
  )
}
