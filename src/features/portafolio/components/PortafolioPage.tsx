import { useProyectos } from '../hooks/useProyectos'
import { ProyectoCard } from './ProyectoCard'
import styles from './PortafolioPage.module.css'

export function PortafolioPage() {
  const { periodo, proyectos } = useProyectos()

  return (
    <main className={styles.page}>
      <h1>Portafolio de innovación</h1>
      {periodo ? <p className={styles.periodo}>{periodo}</p> : null}
      <section className={styles.grid}>
        {proyectos.map((proyecto) => (
          <ProyectoCard key={proyecto.id} proyecto={proyecto} />
        ))}
      </section>
    </main>
  )
}
