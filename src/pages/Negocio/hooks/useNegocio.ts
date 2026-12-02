import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/utils/axiosClient";
import { useModuloMapa } from "@/modules/modulo/hooks/useModuloMapa";
import {
  aplicarTipoNegocio,
  fetchNegocioEstado,
  fetchTipoNegocio,
  fetchTiposNegocio,
  saveTipoPlantilla,
} from "../services/negocio.service";

export const useNegocio = (tipoId?: number | "") => {
  const queryClient = useQueryClient();
  const { refreshModuloMapa } = useModuloMapa();

  const estadoQuery = useQuery({
    queryKey: ["negocio", "estado"],
    queryFn: fetchNegocioEstado,
  });

  const tiposQuery = useQuery({
    queryKey: ["negocio", "tipos"],
    queryFn: fetchTiposNegocio,
  });

  const tipoQuery = useQuery({
    queryKey: ["negocio", "tipo", tipoId],
    queryFn: () => fetchTipoNegocio(Number(tipoId)),
    enabled: !!tipoId,
  });

  const refreshAll = async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["negocio"] }),
      queryClient.refetchQueries({ queryKey: ["negocio"], type: "active" }),
      refreshModuloMapa(),
    ]);
  };

  const guardarPlantilla = useMutation({
    mutationFn: ({ id, modulos }: { id: number; modulos: Array<number | string> }) =>
      saveTipoPlantilla(id, modulos),
    onSuccess: async () => {
      toast.success("Plantilla del tipo guardada.");
      await refreshAll();
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });

  const aplicarTipo = useMutation({
    mutationFn: aplicarTipoNegocio,
    onSuccess: async () => {
      toast.success("Tipo de negocio aplicado.");
      await refreshAll();
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });

  return {
    estado: estadoQuery.data,
    isLoadingEstado: estadoQuery.isLoading,
    isErrorEstado: estadoQuery.isError,
    tipos: tiposQuery.data ?? [],
    isLoadingTipos: tiposQuery.isLoading,
    tipoDetalle: tipoQuery.data,
    isLoadingTipo: tipoQuery.isLoading,
    guardarPlantilla,
    aplicarTipo,
  };
};
