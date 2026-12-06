import { useEffect, useRef, useState } from 'react'
import { ACCENTS } from '../utils/themes'

const navItems = [
  { id: 'overview', icon: '▦', label: 'overview' },
  { id: 'tasks', icon: '☷', label: 'myTasks' },
  { id: 'today', icon: '◷', label: 'today' },
  { id: 'upcoming', icon: '▣', label: 'upcoming' },
  { id: 'completed', icon: '✓', label: 'completed' },
  { id: 'important', icon: '☆', label: 'important' },
  { id: 'calendar', icon: '▦', label: 'calendar' },
  { id: 'settings', icon: '⚙', label: 'settings' },
]

function Sidebar({ page, setPage, t, userName, onAdd, open, collapsed, onToggleCollapse, onClose, language, setLanguage, dark, setDark, accent, setAccent }) {
  const [menu, setMenu] = useState(null) // { style } when open
  const footerRef = useRef(null)
  const menuRef = useRef(null)
  const name = (userName || t.profileName).trim()

  useEffect(() => {
    if (!menu) return undefined
    const close = () => setMenu(null)
    function onPointerDown(event) {
      if (menuRef.current?.contains(event.target) || footerRef.current?.contains(event.target)) return
      close()
    }
    function onKey(event) { if (event.key === 'Escape') close() }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('touchstart', onPointerDown)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', close)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('touchstart', onPointerDown)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', close)
    }
  }, [menu])

  function toggleMenu() {
    if (menu) { setMenu(null); return }
    const rect = footerRef.current.getBoundingClientRect()
    const rtl = document.documentElement.dir === 'rtl'
    const mobile = window.matchMedia('(max-width: 760px)').matches
    const rail = collapsed && !mobile
    const style = { bottom: rail ? window.innerHeight - rect.bottom : window.innerHeight - rect.top + 8 }
    const side = footerRef.current.closest('.sidebar').getBoundingClientRect()
    if (rail) { if (rtl) style.right = window.innerWidth - side.left + 10; else style.left = side.right + 10 }
    else if (rtl) style.right = Math.max(10, window.innerWidth - rect.right)
    else style.left = Math.max(10, rect.left)
    setMenu({ style })
  }
  function go(next) { setPage(next); setMenu(null) }

  return (
    <aside className={`sidebar ${open ? 'open' : ''}`} id="app-sidebar">
      <div className="brand"><span className="brand-mark">t</span><span className="brand-name">taskflow<span className="brand-dot">.</span></span><button type="button" className="sidebar-close" onClick={onClose} aria-label={t.closeMenu}>×</button></div>
      <button className="sidebar-add" onClick={onAdd}><span>＋</span>{t.createTask}</button>
      <div className="nav-label">{t.workspace}</div>
      <nav className="side-nav" aria-label="Main navigation">
        {navItems.map((item) => <button key={item.id} className={`nav-item ${page === item.id ? 'selected' : ''}`} title={t[item.label]} onClick={() => setPage(item.id)}><span className="nav-icon">{item.icon}</span><span>{t[item.label]}</span>{item.id === 'tasks' && <span className="nav-count">{t.all}</span>}</button>)}
      </nav>
      <button type="button" className="sidebar-collapse" onClick={onToggleCollapse} aria-label={collapsed ? t.expandMenu : t.collapseMenu} title={collapsed ? t.expandMenu : t.collapseMenu}><span className="collapse-icon">«</span><span className="collapse-label">{collapsed ? t.expandMenu : t.collapseMenu}</span></button>
      <button type="button" ref={footerRef} className={`sidebar-footer ${menu ? 'menu-open' : ''}`} onClick={toggleMenu} aria-haspopup="menu" aria-expanded={Boolean(menu)} aria-label={t.accountMenu} title={t.accountMenu}>
        <div className="avatar">{name.charAt(0).toUpperCase()}</div>
        <div className="profile-copy"><strong>{name}</strong><span>{t.personalWorkspace}</span></div>
        <span className="more-dots">···</span>
      </button>

      {menu && (
        <div className="profile-menu" role="menu" ref={menuRef} style={menu.style}>
          <div className="profile-menu-head"><div className="avatar">{name.charAt(0).toUpperCase()}</div><div><strong>{name}</strong><span>{t.personalWorkspace}</span></div></div>
          <button type="button" role="menuitem" className="profile-menu-item" onClick={() => go('settings')}><span>⚙</span>{t.settings}</button>
          <button type="button" role="menuitem" className="profile-menu-item" onClick={() => { setLanguage(language === 'en' ? 'ar' : 'en'); setMenu(null) }}><span>文</span>{t.language}<em>{language === 'en' ? 'العربية' : 'English'}</em></button>
          <button type="button" role="menuitem" className="profile-menu-item" onClick={() => { setDark(!dark); setMenu(null) }}><span>{dark ? '☀' : '☾'}</span>{dark ? t.switchToLight : t.switchToDark}</button>
          <div className="profile-menu-colors" role="group" aria-label={t.colorTheme}>
            <span className="profile-menu-label">{t.colorTheme}</span>
            <div className="swatch-row">
              {ACCENTS.map((item) => <button key={item.id} type="button" className={`swatch ${accent === item.id ? 'active' : ''}`} style={{ '--swatch': item.color }} onClick={() => setAccent(item.id)} aria-label={t[item.labelKey]} aria-pressed={accent === item.id} title={t[item.labelKey]} />)}
            </div>
          </div>
        </div>
      )}
    </aside>
  )
}
export default Sidebar
