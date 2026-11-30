import { ICON_DEFS } from './defs'

// Static, trusted markup from the design: rendered once so every <Icon> can <use> it
export default function IconSprite() {
  return <svg className="defs" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" dangerouslySetInnerHTML={{ __html: `<defs>${ICON_DEFS}</defs>` }} />
}
