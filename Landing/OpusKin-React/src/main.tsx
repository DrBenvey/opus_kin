import {useEffect, useState} from 'react'
import {createRoot, hydrateRoot} from 'react-dom/client'
import App, {type Settings} from './App'
import '@fontsource-variable/inter'
import '@fontsource-variable/manrope'
import './styles.css'

const root = document.getElementById('root')!
const embedded = document.getElementById('local-options')
const initial: Settings = embedded?.textContent
  ? JSON.parse(embedded.textContent)
  : {github:'', url:'', email:''}

function Landing() {
  const [settings, setSettings] = useState(initial)
  useEffect(() => {
    const controller = new AbortController()
    // Настройки ссылок можно обновлять и после публикации.
    fetch('./site.json', {cache:'no-store', signal:controller.signal})
      .then(response => response.ok ? response.json() : null)
      .then(data => {
        if (data) setSettings({
          github: typeof data.github === 'string' ? data.github.trim() : initial.github,
          email: typeof data.email === 'string' ? data.email.trim() : initial.email,
          url: initial.url
        })
      })
      .catch(() => { /* Оставляем настройки, встроенные при сборке. */ })
    return () => controller.abort()
  }, [])
  return <App settings={settings} />
}

if (root.hasChildNodes()) hydrateRoot(root, <Landing />)
else createRoot(root).render(<Landing />)
