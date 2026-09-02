import { calcularKpis } from '../calcularKpis'
import { useProyectos } from '../hooks/useProyectos'
import { KpiCard } from './KpiCard'
import { ProyectoCard } from './ProyectoCard'
import styles from './PortafolioPage.module.css'

export function PortafolioPage() {
  const { loading, error, periodo, proyectos } = useProyectos()
  const kpis = calcularKpis(proyectos)

  return (
    <main className={styles.page}>
      <h1>Portafolio de innovación</h1>
      {periodo ? <p className={styles.periodo}>{periodo}</p> : null}
      {loading ? (
        <p className={styles.status} role="status">
          Cargando
        </p>
      ) : error ? (
        <p className={styles.error}>{error}</p>
      ) : (
        <>
          <button type="button" disabled title="Próximamente">
            + Nuevo proyecto
          </button>
          <section className={styles.grid}>
            <KpiCard etiqueta="En tiempo" valor={kpis.en_tiempo} />
            <KpiCard etiqueta="En riesgo" valor={kpis.en_riesgo} />
            <KpiCard etiqueta="Atrasados" valor={kpis.atrasados} />
            <KpiCard etiqueta="Avance global" valor={`${kpis.avance_global}%`} />
          </section>
          {proyectos.length === 0 ? (
            <p className={styles.vacio}>Aún no hay proyectos en este periodo</p>
          ) : (
            <section className={styles.grid}>
              {proyectos.map((proyecto) => (
                <ProyectoCard key={proyecto.id} proyecto={proyecto} />
              ))}
            </section>
          )}
        </>
      )}
    </main>
  )
}
