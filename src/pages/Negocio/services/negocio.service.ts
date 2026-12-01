import axiosClient from "@/utils/axiosClient";
import { NegocioEstado, TipoNegocio } from "../models/negocio.type";

const apiUrl = import.meta.env.VITE_API_URL;
const negocioUrl = `${apiUrl}negocio`;

export const fetchNegocioEstado = async (): Promise<NegocioEstado> => {
  const response = await axiosClient.get<{ data: NegocioEstado }>(negocioUrl);
  return response.data.data;
};

export const fetchTiposNegocio = async (): Promise<TipoNegocio[]> => {
  const response = await axiosClient.get<{ data: TipoNegocio[] }>(`${negocioUrl}/tipos`);
  return response.data.data;
};

export const aplicarTipoNegocio = async (payload: {
  idtipo_negocio: number;
  nombre_negocio?: string | null;
}): Promise<NegocioEstado> => {
  const response = await axiosClient.put<{ data: NegocioEstado }>(negocioUrl, payload);
  return response.data.data;
};

export const fetchTipoNegocio = async (id: number): Promise<TipoNegocio & { modulos: { idmodulos: number; feature_key: string }[] }> => {
  const response = await axiosClient.get<{ data: TipoNegocio & { modulos: { idmodulos: number; feature_key: string }[] } }>(
    `${negocioUrl}/tipos/${id}`
  );
  return response.data.data;
};

export const saveTipoPlantilla = async (id: number, modulos: Array<number | string>) => {
  const response = await axiosClient.put<{ data: TipoNegocio & { modulos: { idmodulos: number; feature_key: string }[] } }>(
    `${negocioUrl}/tipos/${id}/modulos`,
    { modulos }
  );
  return response.data.data;
};
