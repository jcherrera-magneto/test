import type { GetProyectosError, GetProyectosResponse } from './types'

export async function getProyectos(): Promise<GetProyectosResponse> {
  const response = await fetch('/api/innovacion/proyectos')
  if (!response.ok) {
    const body = (await response.json()) as GetProyectosError
    throw new Error(body.error)
  }
  return (await response.json()) as GetProyectosResponse
}
