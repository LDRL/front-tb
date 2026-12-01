export interface TipoNegocioResumen {
  id: number;
  codigo: string;
  nombre: string;
}

export interface ConfiguracionNegocio {
  id: number;
  idtipo_negocio: number | null;
  tipo: TipoNegocioResumen | null;
  nombre_negocio: string | null;
}

export interface ModuloNegocio {
  idmodulos: number;
  feature_key: string;
  feature_label: string;
  permiso_nombre: string | null;
  activo: boolean;
  es_core: boolean;
  requiere: string[];
  requerido_por: string[];
}

export interface NegocioEstado {
  configuracion: ConfiguracionNegocio;
  modulos: ModuloNegocio[];
}

export interface TipoNegocio {
  idtipo_negocio: number;
  codigo: string;
  nombre: string;
  descripcion: string | null;
  estado: boolean;
  total_modulos?: number;
}

export interface PatchModuloResponse {
  modulo: Pick<ModuloNegocio, "idmodulos" | "feature_key" | "feature_label" | "permiso_nombre" | "activo" | "es_core">;
  cambios: Array<{ idmodulos: number; feature_key: string; activo: boolean }>;
}
