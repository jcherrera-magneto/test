import type { Proyecto } from '../api/types'
import styles from './ProyectoCard.module.css'

export interface ProyectoCardProps {
  proyecto: Proyecto
}

export function ProyectoCard({ proyecto }: ProyectoCardProps) {
  return (
    <article className={styles.card}>
      <h3 className={styles.nombre}>{proyecto.nombre}</h3>
      <p className={styles.area}>{proyecto.area}</p>
      <p className={styles.badge}>
        En riesgo · {proyecto.dias_delta} días
      </p>
      <p className={styles.paso}>
        Paso {proyecto.paso_actual.numero} · {proyecto.paso_actual.nombre}
      </p>
      <div className={styles.avance}>
        <div
          className={styles.barra}
          style={{ width: `${proyecto.avance}%` }}
        />
        <span>{proyecto.avance}%</span>
      </div>
      <time className={styles.fecha} dateTime={proyecto.fecha_meta}>
        {proyecto.fecha_meta}
      </time>
      <p className={styles.iniciales}>{proyecto.responsable.iniciales}</p>
    </article>
  )
}
