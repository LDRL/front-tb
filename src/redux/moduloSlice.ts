import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { EmptyModuloState, ModuloMapa } from "@/modules/modulo/models/modulo.type";

interface SetModuloMapaPayload {
  mapa: ModuloMapa;
  inactivos: string[];
}

const moduloSlice = createSlice({
  name: "modulo",
  initialState: EmptyModuloState,
  reducers: {
    setModuloMapa: (state, action: PayloadAction<SetModuloMapaPayload>) => {
      state.mapa = action.payload.mapa;
      state.inactivos = action.payload.inactivos;
      state.loaded = true;
    },
    clearModuloMapa: () => EmptyModuloState,
  },
});

export const { setModuloMapa, clearModuloMapa } = moduloSlice.actions;
export default moduloSlice.reducer;
