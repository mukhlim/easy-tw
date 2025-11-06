import { makeAutoObservable } from "mobx";

export interface MenuItemRaw {
  label: string;
  iconKey?: string;
  path?: string;
}

export interface MenuGroupRaw {
  label: string;
  iconKey?: string;
  accordion?: boolean;
  open?: boolean;
  items?: MenuItemRaw[];
  subGroups?: MenuGroupRaw[];
}

class MenuStore {
  menu: MenuGroupRaw[] = [];

  constructor() {
    makeAutoObservable(this);
    this.buildMenu(); // auto-initialize
  }

  // 🧱 Build menu data (pure data version)
  private buildMenu() {
    this.menu = [
      // ===== DASHBOARD =====
      {
        label: "Dashboard",
        iconKey: "LayoutDashboard",
        open: true,
        accordion: true,
        items: [
          { label: "Overview", iconKey: "Home", path: "/" },
          { label: "Sales Dashboard", iconKey: "TrendingUp", path: "/dashboard/sales" },
          { label: "Finance Dashboard", iconKey: "DollarSign", path: "/dashboard/finance" },
          { label: "Inventory Dashboard", iconKey: "Package", path: "/dashboard/inventory" },
          { label: "Production Dashboard", iconKey: "Factory", path: "/dashboard/production" },
          { label: "HR Dashboard", iconKey: "Users", path: "/dashboard/hr" },
        ],
      },

      // ===== PEMBELIAN =====
      {
        label: "Pembelian",
        iconKey: "ShoppingCart",
        open: false,
        accordion: true,
        items: [
          { label: "Supplier", iconKey: "Users", path: "/pembelian/supplier" },
          { label: "Permintaan Pembelian", iconKey: "FileText", path: "/pembelian/permintaan" },
          { label: "Order Pembelian", iconKey: "ShoppingBag", path: "/pembelian/order" },
          { label: "Penerimaan Barang", iconKey: "PackageCheck", path: "/pembelian/penerimaan" },
          { label: "Faktur Pembelian", iconKey: "Receipt", path: "/pembelian/faktur" },
          { label: "Retur Pembelian", iconKey: "PackageX", path: "/pembelian/retur" },
          { label: "Pembayaran Hutang", iconKey: "CreditCard", path: "/pembelian/pembayaran" },
          { label: "Adjustment Hutang", iconKey: "FileEdit", path: "/pembelian/adjustment" },
        ],
      },

      // ===== PENJUALAN =====
      {
        label: "Penjualan",
        iconKey: "TrendingUp",
        open: false,
        accordion: true,
        items: [
          { label: "Customer", iconKey: "UserCircle", path: "/penjualan/customer" },
          { label: "Quotation", iconKey: "FileSignature", path: "/penjualan/quotation" },
          { label: "Sales Order", iconKey: "ClipboardList", path: "/penjualan/order" },
          { label: "Delivery Order", iconKey: "Truck", path: "/penjualan/delivery" },
          { label: "Faktur Penjualan", iconKey: "FileCheck", path: "/penjualan/faktur" },
          { label: "Retur Penjualan", iconKey: "RotateCcw", path: "/penjualan/retur" },
          { label: "Penerimaan Piutang", iconKey: "Wallet", path: "/penjualan/penerimaan" },
          { label: "Adjustment Piutang", iconKey: "Edit3", path: "/penjualan/adjustment" },
        ],
      },

      // ===== INVENTORY =====
      {
        label: "Inventory",
        iconKey: "Package",
        open: false,
        accordion: true,
        items: [
          { label: "Item Master", iconKey: "Box", path: "/inventory/item" },
          { label: "Kategori Item", iconKey: "Layers", path: "/inventory/kategori" },
          { label: "Gudang", iconKey: "Warehouse", path: "/inventory/gudang" },
          { label: "Stock Opname", iconKey: "ClipboardCheck", path: "/inventory/opname" },
          { label: "Transfer Barang", iconKey: "ArrowLeftRight", path: "/inventory/transfer" },
          { label: "Adjustment Stock", iconKey: "PackagePlus", path: "/inventory/adjustment" },
          { label: "Kartu Stock", iconKey: "BookOpen", path: "/inventory/kartu" },
          { label: "Laporan Stock", iconKey: "BarChart3", path: "/inventory/laporan" },
        ],
      },

      // ===== PRODUKSI =====
      {
        label: "Produksi",
        iconKey: "Factory",
        open: false,
        accordion: true,
        items: [
          { label: "Bill of Material", iconKey: "ListTree", path: "/produksi/bom" },
          { label: "Work Order", iconKey: "Hammer", path: "/produksi/workorder" },
          { label: "Produksi", iconKey: "Cog", path: "/produksi/produksi" },
          { label: "Quality Control", iconKey: "CheckCircle", path: "/produksi/qc" },
          { label: "Material Request", iconKey: "FileInput", path: "/produksi/material-request" },
          { label: "Waste/Scrap", iconKey: "Trash2", path: "/produksi/waste" },
          { label: "Laporan Produksi", iconKey: "PieChart", path: "/produksi/laporan" },
        ],
      },

      // ===== KEUANGAN =====
      {
        label: "Keuangan",
        iconKey: "DollarSign",
        open: false,
        accordion: true,
        items: [
          { label: "Chart of Account", iconKey: "List", path: "/keuangan/coa" },
          { label: "Jurnal Umum", iconKey: "BookMarked", path: "/keuangan/jurnal" },
          { label: "Kas & Bank", iconKey: "Landmark", path: "/keuangan/kasbank" },
          { label: "Penerimaan Kas", iconKey: "ArrowDownToLine", path: "/keuangan/penerimaan" },
          { label: "Pengeluaran Kas", iconKey: "ArrowUpFromLine", path: "/keuangan/pengeluaran" },
          { label: "Bank Transfer", iconKey: "ArrowLeftRight", path: "/keuangan/transfer" },
          { label: "Rekonsiliasi Bank", iconKey: "RefreshCw", path: "/keuangan/rekonsiliasi" },
          { label: "Budget", iconKey: "Target", path: "/keuangan/budget" },
          { label: "Laporan Keuangan", iconKey: "FileSpreadsheet", path: "/keuangan/laporan" },
        ],
      },

      // ===== HR & PAYROLL =====
      {
        label: "HR & Payroll",
        iconKey: "UsersRound",
        open: false,
        accordion: true,
        items: [
          { label: "Karyawan", iconKey: "User", path: "/hr/karyawan" },
          { label: "Departemen", iconKey: "Building2", path: "/hr/departemen" },
          { label: "Jabatan", iconKey: "Briefcase", path: "/hr/jabatan" },
          { label: "Absensi", iconKey: "Calendar", path: "/hr/absensi" },
          { label: "Cuti & Izin", iconKey: "CalendarX", path: "/hr/cuti" },
          { label: "Lembur", iconKey: "Clock", path: "/hr/lembur" },
          { label: "Gaji & Tunjangan", iconKey: "Banknote", path: "/hr/gaji" },
          { label: "Payroll", iconKey: "Calculator", path: "/hr/payroll" },
          { label: "Laporan HR", iconKey: "FileText", path: "/hr/laporan" },
        ],
      },

      // ===== ASET =====
      {
        label: "Aset",
        iconKey: "Building",
        open: false,
        accordion: true,
        items: [
          { label: "Aset Tetap", iconKey: "Home", path: "/aset/tetap" },
          { label: "Kategori Aset", iconKey: "FolderTree", path: "/aset/kategori" },
          { label: "Pembelian Aset", iconKey: "ShoppingCart", path: "/aset/pembelian" },
          { label: "Penjualan Aset", iconKey: "TrendingUp", path: "/aset/penjualan" },
          { label: "Depresiasi", iconKey: "TrendingDown", path: "/aset/depresiasi" },
          { label: "Maintenance", iconKey: "Wrench", path: "/aset/maintenance" },
          { label: "Laporan Aset", iconKey: "FileBarChart", path: "/aset/laporan" },
        ],
      },

      // ===== CRM =====
      {
        label: "CRM",
        iconKey: "Users",
        open: false,
        accordion: true,
        items: [
          { label: "Lead", iconKey: "UserPlus", path: "/crm/lead" },
          { label: "Opportunity", iconKey: "Target", path: "/crm/opportunity" },
          { label: "Activity", iconKey: "Activity", path: "/crm/activity" },
          { label: "Campaign", iconKey: "Megaphone", path: "/crm/campaign" },
          { label: "Contact", iconKey: "Contact", path: "/crm/contact" },
          { label: "Laporan CRM", iconKey: "BarChart", path: "/crm/laporan" },
        ],
      },

      // ===== LAPORAN =====
      {
        label: "Laporan",
        iconKey: "FileText",
        open: false,
        accordion: true,
        items: [
          { label: "Laba Rugi", iconKey: "TrendingUp", path: "/laporan/labarugi" },
          { label: "Neraca", iconKey: "Scale", path: "/laporan/neraca" },
          { label: "Arus Kas", iconKey: "Waves", path: "/laporan/aruskas" },
          { label: "Aging Piutang", iconKey: "Clock3", path: "/laporan/aging-piutang" },
          { label: "Aging Hutang", iconKey: "Clock4", path: "/laporan/aging-hutang" },
          { label: "Penjualan per Item", iconKey: "ShoppingBag", path: "/laporan/penjualan-item" },
          { label: "Pembelian per Item", iconKey: "ShoppingCart", path: "/laporan/pembelian-item" },
          { label: "Custom Report", iconKey: "FileSearch", path: "/laporan/custom" },
        ],
      },

      // ===== SISTEM =====
      {
        label: "Sistem",
        iconKey: "Settings",
        open: false,
        accordion: true,
        items: [
          { label: "User Management", iconKey: "UserCog", path: "/sistem/user" },
          { label: "Role & Permission", iconKey: "ShieldCheck", path: "/sistem/role" },
          { label: "Company Profile", iconKey: "Building2", path: "/sistem/company" },
          { label: "Preferences", iconKey: "SlidersHorizontal", path: "/sistem/preferences" },
          { label: "Audit Log", iconKey: "FileKey", path: "/sistem/audit" },
          { label: "Backup & Restore", iconKey: "Database", path: "/sistem/backup" },
        ],
      },
    ];
  }

  // 🧠 Public getter
  get allMenu() {
    return this.menu;
  }
}

export const menuStore = new MenuStore();
