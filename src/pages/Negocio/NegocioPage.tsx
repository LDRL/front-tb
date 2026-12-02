import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import { FormAutocompleteAsync, FormInputText, IosSwitch } from "@/components";
import { getErrorMessage } from "@/utils/axiosClient";
import { toast } from "react-toastify";
import { useNegocio } from "./hooks/useNegocio";
import { ModuloNegocio } from "./models/negocio.type";

const getAxiosCode = (error: unknown): string | undefined => {
  const e = error as any;
  return e?.response?.data?.code ?? e?.response?.data?.error?.code;
};

const getAxiosDetalles = (error: unknown): any => {
  const e = error as any;
  return e?.response?.data?.detalles ?? e?.response?.data?.error?.detalles;
};

type NegocioForm = {
  tipo: number | "";
  nombreNegocio: string;
};

export default function NegocioPage() {
  const [plantillaLocal, setPlantillaLocal] = useState<Set<string>>(new Set());
  const [confirmAplicar, setConfirmAplicar] = useState(false);

  const { control, watch, reset } = useForm<NegocioForm>({
    defaultValues: { tipo: "", nombreNegocio: "" },
  });

  const tipoSeleccionado = (watch("tipo") ?? "") as number | "";
  const nombreNegocio = watch("nombreNegocio") ?? "";

  const { estado, isLoadingEstado, isErrorEstado, tipos, isLoadingTipos, tipoDetalle, isLoadingTipo, guardarPlantilla, aplicarTipo } =
    useNegocio(tipoSeleccionado);

  useEffect(() => {
    if (!estado?.configuracion) return;
    reset({
      tipo: estado.configuracion.idtipo_negocio ?? "",
      nombreNegocio: estado.configuracion.nombre_negocio ?? "",
    });
  }, [estado?.configuracion.idtipo_negocio, estado?.configuracion.nombre_negocio, reset]);

  useEffect(() => {
    if (!tipoDetalle?.modulos) return;
    setPlantillaLocal(new Set(tipoDetalle.modulos.map((m) => m.feature_key)));
  }, [tipoDetalle?.idtipo_negocio, tipoDetalle?.modulos]);

  const modulosOrdenados = useMemo(() => {
    return [...(estado?.modulos ?? [])].sort((a, b) => a.feature_label.localeCompare(b.feature_label));
  }, [estado?.modulos]);

  const tipoActual = estado?.configuracion.tipo;
  const tipoEditando = tipos.find((t) => t.idtipo_negocio === tipoSeleccionado);

  const isInPlantilla = (modulo: ModuloNegocio) => modulo.es_core || plantillaLocal.has(modulo.feature_key);

  const handleTogglePlantilla = (modulo: ModuloNegocio, checked: boolean) => {
    if (modulo.es_core) return;
    setPlantillaLocal((prev) => {
      const next = new Set(prev);
      if (checked) next.add(modulo.feature_key);
      else next.delete(modulo.feature_key);
      return next;
    });
  };

  const handleGuardarPlantilla = async () => {
    if (tipoSeleccionado === "") return;
    const modulos = modulosOrdenados
      .filter((m) => m.es_core || plantillaLocal.has(m.feature_key))
      .map((m) => m.feature_key);
    try {
      await guardarPlantilla.mutateAsync({ id: Number(tipoSeleccionado), modulos });
    } catch (error) {
      const code = getAxiosCode(error);
      if (code === "PLANTILLA_INCONSISTENTE") {
        const detalles = getAxiosDetalles(error);
        const msg = Array.isArray(detalles)
          ? detalles.map((d: any) => `${d.modulo}: requiere ${Array.isArray(d.requiere) ? d.requiere.join(", ") : ""}`).join(" | ")
          : getErrorMessage(error);
        toast.error(`Plantilla inconsistente: ${msg}`);
      }
    }
  };

  const handleAplicarTipo = async () => {
    if (tipoSeleccionado === "") return;
    const trimmedName = nombreNegocio.trim();
    try {
      await aplicarTipo.mutateAsync({
        idtipo_negocio: Number(tipoSeleccionado),
        ...(trimmedName ? { nombre_negocio: trimmedName } : {}),
      });
      setConfirmAplicar(false);
    } catch {
      setConfirmAplicar(false);
    }
  };

  if (isLoadingEstado) {
    return (
      <Box sx={{ p: 3, display: "flex", justifyContent: "center" }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isErrorEstado || !estado) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error">No se pudo cargar la configuración del negocio.</Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h5" sx={{ mb: 2, fontWeight: 700 }}>
        Configuración de negocio
      </Typography>

      <Stack spacing={2}>
        <Card variant="outlined">
          <CardContent>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <Box>
                <Typography variant="body2" color="text.secondary">Tipo aplicado</Typography>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                  {tipoActual ? `${tipoActual.nombre} (${tipoActual.codigo})` : "Sin perfil aplicado"}
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">Nombre del negocio</Typography>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                  {estado.configuracion.nombre_negocio || "—"}
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        <Card variant="outlined">
          <CardContent>
            <Typography variant="h6" sx={{ mb: 1 }}>
              Editar plantilla por tipo de negocio
            </Typography>
            {/*}
            <Alert severity="info" sx={{ mb: 2 }}>
              Los cambios aquí se guardan en la plantilla del tipo seleccionado. No modifican la instalación hasta que presiones "Aplicar este tipo".
            </Alert>
            {*/}

            <div className="row" style={{marginBottom: 10 }}>
              <Box sx={{ minWidth: 280, flex: 1 }}>
                <FormAutocompleteAsync
                  name="tipo"
                  control={control}
                  label="Tipo de negocio"
                  options={tipos.map((t) => ({
                    value: t.idtipo_negocio,
                    label: `${t.nombre} (${t.codigo})${!t.estado ? " — inactivo" : ""}`,
                  }))}
                  isLoading={isLoadingTipos}
                  getOptionLabel={(o: any) => o.label}
                  getOptionValue={(o: any) => o.value}
                />
              </Box>

              <Box sx={{ minWidth: 280, flex: 1 }}>
                <FormInputText
                  name="nombreNegocio"
                  control={control}
                  label="Nombre del negocio (opcional, al aplicar)"
                />
              </Box>
            </div>
            
            {tipoSeleccionado === "" ? (
              <Alert severity="warning">Selecciona un tipo de negocio para editar su plantilla.</Alert>
            ) : isLoadingTipo ? (
              <Box sx={{ display: "flex", justifyContent: "center", py: 2 }}><CircularProgress size={28} /></Box>
            ) : (
              <>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={1} sx={{ mb: 2 }}>
                  <Button
                    variant="outlined"
                    onClick={handleGuardarPlantilla}
                    disabled={guardarPlantilla.isPending}
                  >
                    Guardar plantilla
                  </Button>
                  <Button
                    variant="contained"
                    onClick={() => setConfirmAplicar(true)}
                    disabled={aplicarTipo.isPending || !tipoEditando?.estado}
                  >
                    Aplicar cambios
                  </Button>
                </Stack>

                {!tipoEditando?.estado && (
                  <Alert severity="warning" sx={{ mb: 2 }}>Este tipo está inactivo; podés editar su plantilla, pero no aplicarlo.</Alert>
                )}

                <Stack divider={<Divider />} spacing={0}>
                  {modulosOrdenados.map((modulo) => {
                    const checked = isInPlantilla(modulo);
                    {/*const aplicadoActivo = modulo.activo; */}
                    return (
                      <Box
                        key={modulo.idmodulos}
                        sx={{
                          py: 1.5,
                          display: "flex",
                          flexDirection: { xs: "column", md: "row" },
                          alignItems: { xs: "stretch", md: "center" },
                          justifyContent: "space-between",
                          gap: 1,
                        }}
                      >
                        <Box sx={{ flex: 1 }}>
                          <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
                            <Typography variant="body1" sx={{ fontWeight: 600 }}>
                              {modulo.feature_label}
                            </Typography>
                            <Chip size="small" label={modulo.feature_key} variant="outlined" />
                            {modulo.es_core && <Chip size="small" color="primary" label="Core" />}
                          </Stack>
                          <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                            {modulo.requiere.length > 0 ? `Requiere: ${modulo.requiere.join(", ")}` : "Sin dependencias"}
                            {modulo.requerido_por.length > 0 ? ` · Requerido por: ${modulo.requerido_por.join(", ")}` : ""}
                          </Typography>
                        </Box>

                        <Stack direction="row" spacing={1} alignItems="center">
                          <IosSwitch
                            checked={checked}
                            disabled={modulo.es_core || guardarPlantilla.isPending}
                            onChange={(value) => handleTogglePlantilla(modulo, value)}
                            color="var(--color-primary)"
                            size="small"
                            
                          />
                        </Stack>
                      </Box>
                    );
                  })}
                </Stack>
              </>
            )}
          </CardContent>
        </Card>
      </Stack>

      <Dialog open={confirmAplicar} onClose={() => setConfirmAplicar(false)}>
        <DialogTitle>Aplicar tipo de negocio</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Se aplicará <strong>{tipoEditando?.nombre ?? "este tipo"}</strong> a la instalación. El estado activo de los módulos cambiará según la plantilla guardada.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmAplicar(false)}>Cancelar</Button>
          <Button
            onClick={handleAplicarTipo}
            variant="contained"
            disabled={aplicarTipo.isPending}
          >
            Aplicar
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
