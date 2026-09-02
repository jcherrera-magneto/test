import { describe, expectTypeOf, it } from 'vitest'
import type {
  GetProyectosError,
  GetProyectosResponse,
  PasoNombre,
  Proyecto,
} from './types'

describe('tipos del contrato GET /api/innovacion/proyectos', () => {
  it('GetProyectosResponse declara periodo string y proyectos Proyecto[]', () => {
    expectTypeOf<GetProyectosResponse['periodo']>().toEqualTypeOf<string>()
    expectTypeOf<GetProyectosResponse['proyectos']>().toEqualTypeOf<Proyecto[]>()
  })

  it('Proyecto declara los campos del contrato', () => {
    expectTypeOf<Proyecto['id']>().toEqualTypeOf<string>()
    expectTypeOf<Proyecto['nombre']>().toEqualTypeOf<string>()
    expectTypeOf<Proyecto['area']>().toEqualTypeOf<string>()
    expectTypeOf<Proyecto['estado']>().toEqualTypeOf<
      'en_tiempo' | 'en_riesgo' | 'atrasado'
    >()
    expectTypeOf<Proyecto['dias_delta']>().toEqualTypeOf<number>()
    expectTypeOf<Proyecto['paso_actual']>().toEqualTypeOf<{
      numero: 1 | 2 | 3 | 4 | 5
      nombre: PasoNombre
    }>()
    expectTypeOf<Proyecto['avance']>().toEqualTypeOf<number>()
    expectTypeOf<Proyecto['fecha_meta']>().toEqualTypeOf<string>()
    expectTypeOf<Proyecto['responsable']>().toEqualTypeOf<{
      nombre: string
      iniciales: string
    }>()
  })

  it('PasoNombre es la union de los cinco pasos', () => {
    expectTypeOf<PasoNombre>().toEqualTypeOf<
      'Idea' | 'Validación' | 'Prototipo' | 'Piloto' | 'Escalado'
    >()
  })

  it('GetProyectosError declara el cuerpo 500 con error string', () => {
    expectTypeOf<GetProyectosError['error']>().toEqualTypeOf<string>()
  })
})
