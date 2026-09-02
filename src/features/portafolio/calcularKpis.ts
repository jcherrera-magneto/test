import type { Proyecto } from './api/types'

export function calcularKpis(proyectos: Proyecto[]) {
  let en_tiempo = 0
  let en_riesgo = 0
  let atrasados = 0
  let sumaAvance = 0

  for (const proyecto of proyectos) {
    if (proyecto.estado === 'en_tiempo') {
      en_tiempo += 1
    } else if (proyecto.estado === 'en_riesgo') {
      en_riesgo += 1
    } else {
      atrasados += 1
    }
    sumaAvance += proyecto.avance
  }

  return {
    en_tiempo,
    en_riesgo,
    atrasados,
    avance_global:
      proyectos.length === 0 ? 0 : Math.round(sumaAvance / proyectos.length),
  }
}
