export type EstadoProyecto = "en_tiempo" | "en_riesgo" | "atrasado";
export type PasoNombre = "Idea" | "Validación" | "Prototipo" | "Piloto" | "Escalado";

export interface Proyecto {
  id: string;
  nombre: string;
  area: string;
  estado: EstadoProyecto;
  dias_delta: number;
  paso_actual: { numero: 1 | 2 | 3 | 4 | 5; nombre: PasoNombre };
  avance: number;
  fecha_meta: string;
  responsable: { nombre: string; iniciales: string };
}

export interface ProyectosResponse {
  periodo: string;
  proyectos: Proyecto[];
}

export interface ErrorResponse {
  error: string;
}
