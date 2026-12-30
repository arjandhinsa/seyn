// Turns a page into HTML. Used by the build only, never sent to the browser.
import { renderToString } from 'react-dom/server'
import { Frame } from './parts/Frame'

export { notFound, routes } from './routes'

export const render = (route) => renderToString(<Frame route={route} />)
