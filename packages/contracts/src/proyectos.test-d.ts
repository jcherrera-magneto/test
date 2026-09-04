import { expectTypeOf, test } from "vitest";
import type {
  ErrorResponse,
  EstadoProyecto,
  PasoNombre,
  Proyecto,
  ProyectosResponse,
} from "./proyectos";

test("los tipos del contrato coinciden con proyectos-api.md#Tipos", () => {
  expectTypeOf<EstadoProyecto>().toEqualTypeOf<
    "en_tiempo" | "en_riesgo" | "atrasado"
  >();
  expectTypeOf<PasoNombre>().toEqualTypeOf<
    "Idea" | "Validación" | "Prototipo" | "Piloto" | "Escalado"
  >();

  expectTypeOf<Proyecto["id"]>().toEqualTypeOf<string>();
  expectTypeOf<Proyecto["nombre"]>().toEqualTypeOf<string>();
  expectTypeOf<Proyecto["area"]>().toEqualTypeOf<string>();
  expectTypeOf<Proyecto["estado"]>().toEqualTypeOf<EstadoProyecto>();
  expectTypeOf<Proyecto["dias_delta"]>().toEqualTypeOf<number>();
  expectTypeOf<Proyecto["avance"]>().toEqualTypeOf<number>();
  expectTypeOf<Proyecto["fecha_meta"]>().toEqualTypeOf<string>();
  expectTypeOf<Proyecto["paso_actual"]>().toEqualTypeOf<{
    numero: 1 | 2 | 3 | 4 | 5;
    nombre: PasoNombre;
  }>();
  expectTypeOf<Proyecto["responsable"]>().toEqualTypeOf<{
    nombre: string;
    iniciales: string;
  }>();
  expectTypeOf<keyof Proyecto>().toEqualTypeOf<
    | "id"
    | "nombre"
    | "area"
    | "estado"
    | "dias_delta"
    | "paso_actual"
    | "avance"
    | "fecha_meta"
    | "responsable"
  >();

  expectTypeOf<ProyectosResponse>().toEqualTypeOf<{
    periodo: string;
    proyectos: Proyecto[];
  }>();
  expectTypeOf<ErrorResponse>().toEqualTypeOf<{ error: string }>();
});
