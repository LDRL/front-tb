import axiosClient from "@/utils/axiosClient";
import { ModuloMapaApiResponse } from "../models/modulo.type";

const apiUrl = import.meta.env.VITE_API_URL;

export const fetchModuloMapa = async (): Promise<ModuloMapaApiResponse> => {
  const response = await axiosClient.get<ModuloMapaApiResponse>(
    `${apiUrl}modulos/public/mapa`
  );
  return response.data;
};
