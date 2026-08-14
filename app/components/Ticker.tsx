import styles from './Ticker.module.css'

const words = [
  'Hand Built',
  'GTA',
  'One Car at a Time',
  'By Appointment',
  'VOLK Studio',
  'Bespoke Restomod',
  'Mississauga',
  'Precision Engineering',
]

export default function Ticker() {
  const items = [...words, ...words] // duplicate for seamless loop

  return (
    <div className={styles.ticker} aria-hidden="true">
      <div className={styles.track}>
        {items.map((w, i) => (
          <span key={i} className={styles.item}>
            {w}
            <span className={styles.dot} />
          </span>
        ))}
      </div>
    </div>
  )
}
