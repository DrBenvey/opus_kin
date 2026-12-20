import {renderToString} from 'react-dom/server'
import App, {type Settings} from './App'

export function render(settings: Settings) {
  return renderToString(<App settings={settings} />)
}
