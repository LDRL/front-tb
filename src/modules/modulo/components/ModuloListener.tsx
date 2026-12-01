import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { AppDispatch } from "@/redux/store";
import { clearModuloMapa, setModuloMapa } from "@/redux/moduloSlice";
import { fetchModuloMapa } from "../services/modulo.service";
import { setModuleInactiveHandler } from "../lib/moduleInactive";

export const ModuloListener = () => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        const response = await fetchModuloMapa();
        if (!active) return;
        dispatch(
          setModuloMapa({
            mapa: response.data ?? {},
            inactivos: response.meta?.inactivos ?? [],
          })
        );
      } catch {
        // Si falla la carga, no bloqueamos por módulo; el backend sigue siendo la fuente de verdad.
      }
    };

    load();

    setModuleInactiveHandler((featureKey) => {
      const label = featureKey ? ` "${featureKey}"` : "";
      toast.warning(`El módulo${label} no está activo en este negocio.`, {
        toastId: `module-inactive-${featureKey ?? "unknown"}`,
      });
      load();
    });

    return () => {
      active = false;
      setModuleInactiveHandler(null);
      dispatch(clearModuloMapa());
    };
  }, [dispatch]);

  return null;
};
