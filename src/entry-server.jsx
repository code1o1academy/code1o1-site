/* eslint-disable react-refresh/only-export-components -- server entry, not a component module */
import { renderToString } from 'react-dom/server'
import App, { css, COURSES } from './App.jsx'

export { css, COURSES }

export function render(page) {
  return renderToString(<App initialPage={page} />)
}
