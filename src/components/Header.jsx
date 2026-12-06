import { useEffect, useMemo, useRef, useState } from 'react'
import { isOverdue } from '../utils/taskHelpers'

function Header({ query, setQuery, language, setLanguage, dark, setDark, tasks, t, userName, onToggleSidebar, sidebarOpen, onNotificationTask, onOpenSettings }) {
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const searchInputRef = useRef(null)

  useEffect(() => {
    function handleShortcut(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchInputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [])

  const notifications = useMemo(() => {
    const today = new Date()
    const localToday = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
    return tasks.filter((task) => task.status !== 'Completed' && (task.dueDate === localToday || isOverdue(task.dueDate, task.status)))
  }, [tasks])

  return (
    <header className="topbar">
      <div className="topbar-start">
      <button type="button" className="menu-button" onClick={onToggleSidebar} aria-label={t.menu} aria-expanded={sidebarOpen} aria-controls="app-sidebar" title={t.menu}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10" /></svg>
      </button>
      <label className="search-box">
        <span aria-hidden="true">⌕</span>
        <input
          ref={searchInputRef}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t.searchPlaceholder}
          aria-label={t.searchPlaceholder}
        />
        <kbd>⌘ K</kbd>
      </label>
      </div>

      <div className="topbar-actions">
        <button
          className="icon-button theme-button"
          onClick={() => setDark((current) => !current)}
          aria-label={dark ? t.switchToLight : t.switchToDark}
          title={dark ? t.switchToLight : t.switchToDark}
        >
          {dark ? '☀' : '☾'}
        </button>

        <div className="header-popover-wrap">
          <button
            className={`icon-button notification-button ${notificationsOpen ? 'is-open' : ''}`}
            onClick={() => { setNotificationsOpen((open) => !open); setProfileOpen(false) }}
            aria-label={t.notifications}
            aria-expanded={notificationsOpen}
            title={t.notifications}
          >
            ♧
            {notifications.length > 0 && <i />}
          </button>
          {notificationsOpen && (
            <div className="header-popover notifications-popover">
              <div className="popover-heading">
                <strong>{t.notifications}</strong>
                <span>{notifications.length}</span>
              </div>
              {notifications.length ? notifications.map((task) => (
                <button
                  className="notification-item"
                  key={task.id}
                  onClick={() => { onNotificationTask(task); setNotificationsOpen(false) }}
                >
                  <strong>{task.title}</strong>
                  <span>{isOverdue(task.dueDate, task.status) ? t.overdue : t.dueToday}</span>
                </button>
              )) : <p className="popover-empty">{t.noNotifications}</p>}
            </div>
          )}
        </div>

        <button className="language-button" onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}>
          {language === 'en' ? 'عربي' : 'EN'}
        </button>

        <div className="header-popover-wrap">
          <button
            className="top-avatar avatar-button"
            onClick={() => { setProfileOpen((open) => !open); setNotificationsOpen(false) }}
            aria-label={t.profile}
            aria-expanded={profileOpen}
            title={t.profile}
          >
            {(userName || t.profileName).trim().charAt(0).toUpperCase()}
          </button>
          {profileOpen && (
            <div className="header-popover profile-popover">
              <strong>{userName || t.profileName}</strong>
              <span>{t.personalWorkspace}</span>
              <button className="profile-settings-button" onClick={() => { onOpenSettings(); setProfileOpen(false) }}>
                {t.settings}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
