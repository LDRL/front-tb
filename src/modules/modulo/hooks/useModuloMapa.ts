import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { setModuloMapa } from "@/redux/moduloSlice";
import { EmptyModuloState } from "../models/modulo.type";
import { fetchModuloMapa } from "../services/modulo.service";

export const useModuloMapa = () => {
  const dispatch = useDispatch<AppDispatch>();
  const modulo = useSelector((state: RootState) => state.modulo) ?? EmptyModuloState;

  const refreshModuloMapa = useCallback(async () => {
    const response = await fetchModuloMapa();
    const inactivos = response.meta?.inactivos ?? [];
    dispatch(setModuloMapa({ mapa: response.data ?? {}, inactivos }));
    return response;
  }, [dispatch]);

  const isModuleActive = useCallback(
    (featureKey?: string | string[] | null) => {
      if (!featureKey) return true;
      // Mientras no carga el mapa, no bloqueamos por módulo (el permiso sigue mandando).
      if (!modulo.loaded) return true;

      const keys = Array.isArray(featureKey) ? featureKey : [featureKey];
      // Activo si el backend lo reporta en mapa o si no lo marca como inactivo.
      // La ausencia en ambos casos se trata como activo para no romper claves desconocidas.
      return keys.some((key) => !modulo.inactivos.includes(key));
    },
    [modulo.loaded, modulo.inactivos]
  );

  return { ...modulo, refreshModuloMapa, isModuleActive };
};
