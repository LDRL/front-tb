// feature_key del backend (config/modulo-gates.js) -> áreas del front.
// Claves alineadas al backend; usar estas constantes para evitar strings sueltos.
export const MODULE_FEATURE = {
  PRODUCTOS: "productos",
  CATEGORIAS: "categorias",
  MARCAS: "marcas",
  UNIDADES: "unidades",
  PRESENTACIONES: "presentaciones",
  CLIENTES: "clientes",
  PROVEEDORES: "proveedores",
  VENTAS: "ventas",
  COMPRAS: "compras",
  CAJA: "caja",
  INVENTARIO: "inventario",
  POS: "pos",
  TALLAS: "tallas",
  COLORES: "colores",
  PUBLICOS: "publicos",
} as const;

export type ModuleFeatureKey = (typeof MODULE_FEATURE)[keyof typeof MODULE_FEATURE];
