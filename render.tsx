import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import Hospitality from './Hospitality'

export function render(path:string) {
  return renderToString(
    <StrictMode>
      <Hospitality path={path}/>
    </StrictMode>,
  )
}
export {tracks, titleFor, homeCopy} from './content'
