import { Icon } from '../components/icon.js'

export type GlossyAccent = 'mint' | 'violet' | 'sky' | 'peach'

export function GlassArtwork({ style }: { style: 'orbit' | 'bars' }) {
  if (style === 'bars') {
    return (
      <div className="lk-glass-chart" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
    )
  }

  return (
    <div className="lk-glass-art" aria-hidden="true">
      <span className="lk-glass-orbit" />
      <span className="lk-glass-tile lk-glass-tile-home"><Icon name="home" /></span>
      <span className="lk-glass-tile lk-glass-tile-people"><Icon name="people" /></span>
      <span className="lk-glass-tile lk-glass-tile-orders"><Icon name="orders" /></span>
    </div>
  )
}
