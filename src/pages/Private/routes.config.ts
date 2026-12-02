import { lazy } from "react";
import { PrivateRoutes } from "@/models";
import { PERMISSIONS } from "@/modules/auth/helper/permissions";
import { MODULE_FEATURE } from "@/modules/modulo/helper/moduleGates";

export interface RouteConfig {
  path: string;
  Component: React.LazyExoticComponent<React.ComponentType<any>>;
  permission?: string | string[];
  featureKey?: string | string[];
}

const Dashboard = lazy(() => import("./Dashboard/Dashboard"))
const Home = lazy(() => import("./Home/Home"))
const Product = lazy(() => import("../product/ProductPage"))
const ProductCreate = lazy(() => import("../product").then(m => ({ default: m.ProductCreate })))
const ProductInitialStock = lazy(() => import("../product").then(m => ({ default: m.ProductInitialStock })))
const Category = lazy(() => import("../Category/CategoryPage"))
const CategoryCreate = lazy(() => import("../Category").then(m => ({ default: m.CategoryCreate })))
const Brand = lazy(() => import("../Brand/BrandPage"))
const BrandCreate = lazy(() => import("../Brand").then(m => ({ default: m.BrandCreate })))
const Presentation = lazy(() => import("../Presentation/PresentationPage"))
const PresentationCreate = lazy(() => import("../Presentation").then(m => ({ default: m.PresentationCreate })))
const Unit = lazy(() => import("../Unit/UnitPage"))
const Talla = lazy(() => import("../Talla/TallaPage"))
const Color = lazy(() => import("../Color/ColorPage"))
const Publico = lazy(() => import("../Publico/PublicoPage"))
const Buy = lazy(() => import("../Buy/BuyPage"))
const BuyCreate = lazy(() => import("../Buy").then(m => ({ default: m.BuyCreate })))
const BuyShow = lazy(() => import("../Buy").then(m => ({ default: m.BuyShow })))
const Sale = lazy(() => import("../Sale/SalePage"))
const SaleCreate = lazy(() => import("../Sale").then(m => ({ default: m.SaleCreate })))
const SaleShow = lazy(() => import("../Sale").then(m => ({ default: m.SaleShow })))
const Pos = lazy(() => import("../Pos/PosPage"))
const Restaurant = lazy(() => import("../Restaurant/RestaurantRoutes"))
const User = lazy(() => import("../User/UserPage"))
const UserCreate = lazy(() => import("../User").then(m => ({ default: m.UserCreate })))
const Supplier = lazy(() => import("../Supplier/SupplierPage"))
const SupplierCreate = lazy(() => import("../Supplier").then(m => ({ default: m.SupplierCreate })))
const Client = lazy(() => import("../Client/ClientPage"))
const ClientCreate = lazy(() => import("../Client").then(m => ({ default: m.ClientCreate })))
const Rol = lazy(() => import("../Rol/RolPage"))
const RolCreate = lazy(() => import("../Rol").then(m => ({ default: m.RoleCreate })))
const Configuracion = lazy(() => import("../Config/ConfigPage"))
const Reporte = lazy(() => import("../Reporte").then(m => ({ default: m.ReportePage })))
const ReporteInventario = lazy(() => import("../Reporte").then(m => ({ default: m.InventarioPage })))
const ReporteLote = lazy(() => import("../Reporte").then(m => ({ default: m.LotePage })))
const Caja = lazy(() => import("../Caja/CajaPage"))
const CajaHistorial = lazy(() => import("../Caja/CajaHistorialPage"))
const CajaSesion = lazy(() => import("../Caja/components/SesionDetail/CajaSesionPage"))
const Descuento = lazy(() => import("../Descuento/DescuentoPage"))
const DescuentoCreate = lazy(() => import("../Descuento").then(m => ({ default: m.DescuentoCreate })))
const Negocio = lazy(() => import("../Negocio/NegocioPage"))

export const publicRoutes: RouteConfig[] = [
  { path: PrivateRoutes.DASHBOARD, Component: Dashboard },
  { path: PrivateRoutes.HOME, Component: Home },
];

export const protectedRoutes: RouteConfig[] = [
  { path: PrivateRoutes.PRODUCT, Component: Product, permission: PERMISSIONS.PRODUCTS.READ, featureKey: MODULE_FEATURE.PRODUCTOS },
  { path: PrivateRoutes.PRODUCT_CREATE, Component: ProductCreate, permission: PERMISSIONS.PRODUCTS.CREATE, featureKey: MODULE_FEATURE.PRODUCTOS },
  { path: PrivateRoutes.PRODUCT_INITIAL_STOCK, Component: ProductInitialStock, permission: PERMISSIONS.PRODUCTS.CREATE, featureKey: MODULE_FEATURE.PRODUCTOS },
  { path: PrivateRoutes.PRODUCT_EDIT, Component: ProductCreate, permission: PERMISSIONS.PRODUCTS.UPDATE, featureKey: MODULE_FEATURE.PRODUCTOS },

  { path: PrivateRoutes.CATEGORY, Component: Category, permission: PERMISSIONS.CATEGORIES.READ, featureKey: MODULE_FEATURE.CATEGORIAS },
  { path: PrivateRoutes.CATEGORY_CREATE, Component: CategoryCreate, permission: PERMISSIONS.CATEGORIES.CREATE, featureKey: MODULE_FEATURE.CATEGORIAS },
  { path: PrivateRoutes.CATEGORY_EDIT, Component: CategoryCreate, permission: PERMISSIONS.CATEGORIES.UPDATE, featureKey: MODULE_FEATURE.CATEGORIAS },

  { path: PrivateRoutes.BRAND, Component: Brand, permission: PERMISSIONS.BRANDS.READ, featureKey: MODULE_FEATURE.MARCAS },
  { path: PrivateRoutes.BRAND_CREATE, Component: BrandCreate, permission: PERMISSIONS.BRANDS.CREATE, featureKey: MODULE_FEATURE.MARCAS },
  { path: PrivateRoutes.BRAND_EDIT, Component: BrandCreate, permission: PERMISSIONS.BRANDS.UPDATE, featureKey: MODULE_FEATURE.MARCAS },

  { path: PrivateRoutes.PRESENTATION, Component: Presentation, permission: PERMISSIONS.PRESENTATIONS.READ, featureKey: MODULE_FEATURE.PRESENTACIONES },
  { path: PrivateRoutes.PRESENTATION_CREATE, Component: PresentationCreate, permission: PERMISSIONS.PRESENTATIONS.CREATE, featureKey: MODULE_FEATURE.PRESENTACIONES },
  { path: PrivateRoutes.PRESENTATION_EDIT, Component: PresentationCreate, permission: PERMISSIONS.PRESENTATIONS.UPDATE, featureKey: MODULE_FEATURE.PRESENTACIONES },

  { path: PrivateRoutes.UNIT, Component: Unit, permission: PERMISSIONS.UNITS.READ, featureKey: MODULE_FEATURE.UNIDADES },
  { path: PrivateRoutes.TALLA, Component: Talla, permission: PERMISSIONS.TALLAS.READ, featureKey: MODULE_FEATURE.TALLAS },
  { path: PrivateRoutes.COLOR, Component: Color, permission: PERMISSIONS.COLORS.READ, featureKey: MODULE_FEATURE.COLORES },
  { path: PrivateRoutes.PUBLICO, Component: Publico, permission: PERMISSIONS.PUBLICOS.READ, featureKey: MODULE_FEATURE.PUBLICOS },

  { path: PrivateRoutes.BUY, Component: Buy, permission: PERMISSIONS.PURCHASES.READ, featureKey: MODULE_FEATURE.COMPRAS },
  { path: PrivateRoutes.BUY_CREATE, Component: BuyCreate, permission: PERMISSIONS.PURCHASES.CREATE, featureKey: MODULE_FEATURE.COMPRAS },
  { path: PrivateRoutes.BUY_SHOW, Component: BuyShow, permission: PERMISSIONS.PURCHASES.READ, featureKey: MODULE_FEATURE.COMPRAS },

  { path: PrivateRoutes.SALE, Component: Sale, permission: PERMISSIONS.SALES.READ, featureKey: MODULE_FEATURE.VENTAS },
  { path: PrivateRoutes.SALE_CREATE, Component: SaleCreate, permission: PERMISSIONS.SALES.CREATE, featureKey: MODULE_FEATURE.VENTAS },
  { path: PrivateRoutes.SALE_SHOW, Component: SaleShow, permission: PERMISSIONS.SALES.READ, featureKey: MODULE_FEATURE.VENTAS },
  { path: PrivateRoutes.POS, Component: Pos, permission: [PERMISSIONS.SALES.READ, PERMISSIONS.SALES.CREATE], featureKey: MODULE_FEATURE.POS },
  { path: `${PrivateRoutes.RESTAURANT}/*`, Component: Restaurant },

  { path: PrivateRoutes.USER, Component: User, permission: PERMISSIONS.USERS.READ },
  { path: PrivateRoutes.USER_CREATE, Component: UserCreate, permission: PERMISSIONS.USERS.CREATE },
  { path: PrivateRoutes.USER_EDIT, Component: UserCreate, permission: PERMISSIONS.USERS.UPDATE },

  { path: PrivateRoutes.SUPPLIER, Component: Supplier, permission: PERMISSIONS.PROVIDERS.READ, featureKey: MODULE_FEATURE.PROVEEDORES },
  { path: PrivateRoutes.SUPPLIER_CREATE, Component: SupplierCreate, permission: PERMISSIONS.PROVIDERS.CREATE, featureKey: MODULE_FEATURE.PROVEEDORES },
  { path: PrivateRoutes.SUPPLIER_EDIT, Component: SupplierCreate, permission: PERMISSIONS.PROVIDERS.UPDATE, featureKey: MODULE_FEATURE.PROVEEDORES },

  { path: PrivateRoutes.CLIENT, Component: Client, permission: PERMISSIONS.CLIENTS.READ, featureKey: MODULE_FEATURE.CLIENTES },
  { path: PrivateRoutes.CLIENT_CREATE, Component: ClientCreate, permission: PERMISSIONS.CLIENTS.CREATE, featureKey: MODULE_FEATURE.CLIENTES },
  { path: PrivateRoutes.CLIENT_EDIT, Component: ClientCreate, permission: PERMISSIONS.CLIENTS.UPDATE, featureKey: MODULE_FEATURE.CLIENTES },

  { path: PrivateRoutes.ROL, Component: Rol, permission: PERMISSIONS.ROLES.READ },
  { path: PrivateRoutes.ROL_CREATE, Component: RolCreate, permission: PERMISSIONS.ROLES.CREATE },
  { path: PrivateRoutes.ROL_EDIT, Component: RolCreate, permission: PERMISSIONS.ROLES.UPDATE },

  { path: PrivateRoutes.CONFIGURACION, Component: Configuracion, permission: PERMISSIONS.USERS.READ },
  { path: PrivateRoutes.NEGOCIO, Component: Negocio, permission: PERMISSIONS.NEGOCIO.READ },

  { path: PrivateRoutes.CAJA, Component: Caja, permission: PERMISSIONS.CAJA.READ, featureKey: MODULE_FEATURE.CAJA },
  { path: PrivateRoutes.CAJA_SESION_CAJA, Component: Caja, permission: PERMISSIONS.CAJA.READ, featureKey: MODULE_FEATURE.CAJA },
  { path: PrivateRoutes.CAJA_HISTORIAL, Component: CajaHistorial, permission: PERMISSIONS.CAJA.READ, featureKey: MODULE_FEATURE.CAJA },
  { path: PrivateRoutes.CAJA_SESION, Component: CajaSesion, permission: PERMISSIONS.CAJA.READ, featureKey: MODULE_FEATURE.CAJA },

  { path: PrivateRoutes.DESCUENTO, Component: Descuento, permission: PERMISSIONS.DESCUENTOS.READ },
  { path: PrivateRoutes.DESCUENTO_CREATE, Component: DescuentoCreate, permission: PERMISSIONS.DESCUENTOS.CREATE },
  { path: PrivateRoutes.DESCUENTO_EDIT, Component: DescuentoCreate, permission: PERMISSIONS.DESCUENTOS.UPDATE },

  { path: PrivateRoutes.REPORTE, Component: Reporte, permission: PERMISSIONS.REPORT.READ, featureKey: MODULE_FEATURE.INVENTARIO },
  { path: PrivateRoutes.REPORTE_INVENTARIO, Component: ReporteInventario, permission: PERMISSIONS.REPORT.READ, featureKey: MODULE_FEATURE.INVENTARIO },
  { path: PrivateRoutes.REPORTE_LOTE_X_VENCER, Component: ReporteLote, permission: PERMISSIONS.LOTE.READ, featureKey: MODULE_FEATURE.INVENTARIO },
];
