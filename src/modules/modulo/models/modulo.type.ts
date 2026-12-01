export type ModuloMapa = Record<string, string | null>;

export interface ModuloMapaApiResponse {
  ok?: boolean;
  message?: string;
  data: ModuloMapa;
  meta?: {
    inactivos?: string[];
  };
}

export interface ModuloState {
  mapa: ModuloMapa;
  inactivos: string[];
  loaded: boolean;
}

export const EmptyModuloState: ModuloState = {
  mapa: {},
  inactivos: [],
  loaded: false,
};
