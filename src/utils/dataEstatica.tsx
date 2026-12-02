import HomeIcon from '@mui/icons-material/Home';
import SummarizeIcon from '@mui/icons-material/Summarize';
import PointOfSaleIcon from '@mui/icons-material/PointOfSale';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';

import PersonIcon from '@mui/icons-material/Person';
import InventoryIcon  from '@mui/icons-material/Inventory';
import ShoppingCartIcon   from '@mui/icons-material/ShoppingCart';
import SettingsIcon from '@mui/icons-material/Settings';

import { PERMISSIONS } from '@/modules/auth/helper/permissions';
import { MODULE_FEATURE } from '@/modules/modulo/helper/moduleGates';

export interface SidebarSubLink {
  title: string;
  path: string;
  icon?: React.ReactNode;
  permission?: string | null;
  featureKey?: string | string[] | null;
}

export interface SidebarLink {
  label: string;
  icon: React.ReactNode;
  to: string;
  path?: string;
  permission: string | string[] | null;
  featureKey?: string | string[] | null;

  subNav?: SidebarSubLink[];

  iconOpened?: React.ReactNode;
  iconClosed?: React.ReactNode;
}

export const DesplegableUser = [
  {
    text: "Mi perfil",
    icono: "",
    tipo: "miperfil",
  },
  {
    text: "Configuracion",
    icono: "",
    tipo: "configuracion",
  },
  {
    text: "Cerrar sesión",
    icono: "",
    tipo: "cerrarsesion",
  },
];

export const LinksArray: SidebarLink[] = [

  {
    label: "Home",
    icon: <HomeIcon />,
    to: "/private/dashboard",
    path: "/private/dashboard",
    permission: null
  },


  {
    label: "Inventario",
    icon: <InventoryIcon />,
    to: "#",
    permission: [
      PERMISSIONS.PRODUCTS.READ,
      PERMISSIONS.CATEGORIES.READ,
      PERMISSIONS.BRANDS.READ,
      PERMISSIONS.PRESENTATIONS.READ,
      PERMISSIONS.UNITS.READ,
      PERMISSIONS.TALLAS.READ,
      PERMISSIONS.COLORS.READ,
      PERMISSIONS.PUBLICOS.READ,
      PERMISSIONS.DESCUENTOS.READ
    ],
    featureKey: [
      MODULE_FEATURE.PRODUCTOS,
      MODULE_FEATURE.CATEGORIAS,
      MODULE_FEATURE.MARCAS,
      MODULE_FEATURE.PRESENTACIONES,
      MODULE_FEATURE.UNIDADES,
      MODULE_FEATURE.TALLAS,
      MODULE_FEATURE.COLORES,
      MODULE_FEATURE.PUBLICOS,
    ],

    subNav: [
      {
        title: "Producto",
        path: "/private/product",
        permission: PERMISSIONS.PRODUCTS.READ,
        featureKey: MODULE_FEATURE.PRODUCTOS,
      },
      {
        title: "Categorias",
        path: "/private/category",
        permission: PERMISSIONS.CATEGORIES.READ,
        featureKey: MODULE_FEATURE.CATEGORIAS,
      },
      {
        title: "Marcas",
        path: "/private/brand",
        permission: PERMISSIONS.BRANDS.READ,
        featureKey: MODULE_FEATURE.MARCAS,
      },
      {
        title: "Presentaciones",
        path: "/private/presentation",
        permission: PERMISSIONS.PRESENTATIONS.READ,
        featureKey: MODULE_FEATURE.PRESENTACIONES,
      },
      {
        title: "Descuentos",
        path: "/private/descuento",
        permission: PERMISSIONS.DESCUENTOS.READ,
      },
      {
        title: "Unidades de medida",
        path: "/private/unit",
        permission: PERMISSIONS.UNITS.READ,
        featureKey: MODULE_FEATURE.UNIDADES,
      },
      {
        title: "Tallas",
        path: "/private/talla",
        permission: PERMISSIONS.TALLAS.READ,
        featureKey: MODULE_FEATURE.TALLAS,
      },
      {
        title: "Colores",
        path: "/private/color",
        permission: PERMISSIONS.COLORS.READ,
        featureKey: MODULE_FEATURE.COLORES,
      },
      {
        title: "Públicos",
        path: "/private/publico",
        permission: PERMISSIONS.PUBLICOS.READ,
        featureKey: MODULE_FEATURE.PUBLICOS,
      },
    ],
  },
  {
    label: "Ventas",
    icon: <PointOfSaleIcon />,
    to: "/private/sale",
    path: "/private/sale",
    permission: PERMISSIONS.SALES.READ,
    featureKey: MODULE_FEATURE.VENTAS,
  },
  {
    label: "POS",
    icon: <PointOfSaleIcon />,
    to: "/private/pos",
    path: "/private/pos",
    permission: PERMISSIONS.SALES.READ,
    featureKey: MODULE_FEATURE.POS,
  },

  {
    label: "Caja",
    icon: <AccountBalanceWalletIcon />,
    to: "#",
    permission: PERMISSIONS.CAJA.READ,
    featureKey: MODULE_FEATURE.CAJA,
    subNav: [
      {
        title: "Sesión de caja",
        path: "/private/caja/sesion",
        permission: PERMISSIONS.CAJA.READ,
        featureKey: MODULE_FEATURE.CAJA,
      },
      {
        title: "Historial",
        path: "/private/caja/historial",
        permission: PERMISSIONS.CAJA.READ,
        featureKey: MODULE_FEATURE.CAJA,
      },
    ],
  },
  {
    label: "Restaurante",
    icon: <RestaurantMenuIcon />,
    to: "/private/restaurant/pedidos",
    permission: null,
    subNav: [
      {
        title: "Pedidos",
        path: "/private/restaurant/pedidos",
        permission: null,
      },
      {
        title: "Caja",
        path: "/private/restaurant/caja",
        permission: null,
      },
      {
        title: "Menu",
        path: "/private/restaurant/menu",
        permission: null,
      },
    ],
  },

  {
    label: "Compras",
    icon: <ShoppingCartIcon />,
    to: "/private/buy",
    path: "/private/buy",
    permission: PERMISSIONS.PURCHASES.READ,
    featureKey: MODULE_FEATURE.COMPRAS,
  },

  {
    label: "Contactos",
    icon: <PersonIcon />,
    to: "#",
    permission: [
      PERMISSIONS.PROVIDERS.READ,
      PERMISSIONS.CLIENTS.READ
    ],
    featureKey: [MODULE_FEATURE.PROVEEDORES, MODULE_FEATURE.CLIENTES],

    subNav: [
      {
        title: "Proveedores",
        path: "/private/proveedor",
        permission: PERMISSIONS.PROVIDERS.READ,
        featureKey: MODULE_FEATURE.PROVEEDORES,
      },
      {
        title: "Clientes",
        path: "/private/client",
        permission: PERMISSIONS.CLIENTS.READ,
        featureKey: MODULE_FEATURE.CLIENTES,
      },
    ],
  },

  {
    label: "Administración",
    icon: <SettingsIcon />,
    to: "#",
    permission: [PERMISSIONS.USERS.READ, PERMISSIONS.NEGOCIO.READ],

    subNav: [
      {
        title: "Roles",
        path: "/private/rol",
        permission: PERMISSIONS.ROLES.READ,
      },
      {
        title: "Usuarios",
        path: "/private/user",
        permission: PERMISSIONS.USERS.READ,
      },
      {
        title: "Configuración",
        path: "/private/configuracion",
        permission: PERMISSIONS.USERS.READ,
      },
      {
        title: "Negocio",
        path: "/private/configuracion/negocio",
        permission: PERMISSIONS.NEGOCIO.READ,
      },
    ],
  },
  {
    label: "Reportes",
    icon: <SummarizeIcon />,
    to: "#",
    permission: null,
    featureKey: MODULE_FEATURE.INVENTARIO,

    subNav: [
      {
        title: "Inventario",
        path: "/private/reporte/inventario",
        permission: PERMISSIONS.REPORT.READ,
        featureKey: MODULE_FEATURE.INVENTARIO,
      },
      {
        title: "Lotes",
        path: "/private/reporte/lote",
        permission: PERMISSIONS.LOTE.READ,
        featureKey: MODULE_FEATURE.INVENTARIO,
      },
    ],
  },
];

export const SecondarylinksArray = [
  {
    label: "Configuración",
    icon: "",
    to: "/configurar",
  },
];
