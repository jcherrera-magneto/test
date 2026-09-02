import styles from './KpiCard.module.css'

export interface KpiCardProps {
  etiqueta: string
  valor: string | number
}

export function KpiCard({ etiqueta, valor }: KpiCardProps) {
  return (
    <div className={styles.card}>
      <p className={styles.etiqueta}>{etiqueta}</p>
      <p className={styles.valor}>{valor}</p>
    </div>
  )
}
