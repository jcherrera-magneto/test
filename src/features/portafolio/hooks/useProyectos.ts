import { useEffect, useState } from 'react'
import { getProyectos } from '../api/proyectos'
import type { Proyecto } from '../api/types'

export function useProyectos() {
  const [loading, setLoading] = useState(true)
  const [proyectos, setProyectos] = useState<Proyecto[]>([])
  const [periodo, setPeriodo] = useState<string | undefined>()
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getProyectos()
      .then((data) => {
        setPeriodo(data.periodo)
        setProyectos(data.proyectos)
        setError(null)
        setLoading(false)
      })
      .catch((err: unknown) => {
        const message = err instanceof Error ? err.message : String(err)
        setError(message)
        setProyectos([])
        setLoading(false)
      })
  }, [])

  return { loading, proyectos, periodo, error }
}
