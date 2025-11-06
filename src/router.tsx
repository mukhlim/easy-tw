import { createBrowserRouter, Outlet } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";

// Dashboard
import {
  OverviewPage,
  SalesDashboardPage,
  FinanceDashboardPage,
  InventoryDashboardPage,
  ProductionDashboardPage,
  HRDashboardPage,
} from "./pages/dashboard";

// Pembelian
import { SupplierPage } from "./pages/pembelian/SupplierPage";
import {
  PermintaanPembelianPage,
  OrderPembelianPage,
  PenerimaanBarangPage,
  FakturPembelianPage,
  ReturPembelianPage,
  PembayaranHutangPage,
  AdjustmentHutangPage,
} from "./pages/pembelian";

// Penjualan
import {
  CustomerPage,
  QuotationPage,
  SalesOrderPage,
  DeliveryOrderPage,
  FakturPenjualanPage,
  ReturPenjualanPage,
  PenerimaanPiutangPage,
  AdjustmentPiutangPage,
} from "./pages/penjualan";

// Inventory
import {
  ItemMasterPage,
  KategoriItemPage,
  GudangPage,
  StockOpnamePage,
  TransferBarangPage,
  AdjustmentStockPage,
  KartuStockPage,
  LaporanStockPage,
} from "./pages/inventory";

// Produksi
import {
  BOMPage,
  WorkOrderPage,
  ProduksiPage,
  QCPage,
  MaterialRequestPage,
  WastePage,
  LaporanProduksiPage,
} from "./pages/produksi";

// Keuangan
import {
  COAPage,
  JurnalUmumPage,
  KasBankPage,
  PenerimaanKasPage,
  PengeluaranKasPage,
  BankTransferPage,
  RekonsiliasiBankPage,
  BudgetPage,
  LaporanKeuanganPage,
} from "./pages/keuangan";

// HR
import {
  KaryawanPage,
  DepartemenPage,
  JabatanPage,
  AbsensiPage,
  CutiPage,
  LemburPage,
  GajiPage,
  PayrollPage,
  LaporanHRPage,
} from "./pages/hr";

// Aset
import {
  AsetTetapPage,
  KategoriAsetPage,
  PembelianAsetPage,
  PenjualanAsetPage,
  DepresiasiPage,
  MaintenancePage,
  LaporanAsetPage,
} from "./pages/aset";

// CRM
import {
  LeadPage,
  OpportunityPage,
  ActivityPage,
  CampaignPage,
  ContactPage,
  LaporanCRMPage,
} from "./pages/crm";

// Laporan
import {
  LabaRugiPage,
  NeracaPage,
  ArusKasPage,
  AgingPiutangPage,
  AgingHutangPage,
  PenjualanPerItemPage,
  PembelianPerItemPage,
  CustomReportPage,
} from "./pages/laporan";

// Sistem
import {
  UserManagementPage,
  RolePermissionPage,
  CompanyProfilePage,
  PreferencesPage,
  AuditLogPage,
  BackupRestorePage,
} from "./pages/sistem";

const LayoutWrapper = () => (
  <RootLayout footer={<div>© 2025 Greatsoft — All rights reserved</div>}>
    <Outlet />
  </RootLayout>
);

export const router = createBrowserRouter([
  {
    path: "/",
    element: <LayoutWrapper />,
    children: [
      { index: true, element: <OverviewPage /> },
      
      // Dashboard
      { path: "dashboard/sales", element: <SalesDashboardPage /> },
      { path: "dashboard/finance", element: <FinanceDashboardPage /> },
      { path: "dashboard/inventory", element: <InventoryDashboardPage /> },
      { path: "dashboard/production", element: <ProductionDashboardPage /> },
      { path: "dashboard/hr", element: <HRDashboardPage /> },

      // Pembelian
      { path: "pembelian/supplier", element: <SupplierPage /> },
      { path: "pembelian/supplier/:id", element: <SupplierPage /> },
      { path: "pembelian/permintaan", element: <PermintaanPembelianPage /> },
      { path: "pembelian/permintaan/:id", element: <PermintaanPembelianPage /> },
      { path: "pembelian/order", element: <OrderPembelianPage /> },
      { path: "pembelian/order/:id", element: <OrderPembelianPage /> },
      { path: "pembelian/penerimaan", element: <PenerimaanBarangPage /> },
      { path: "pembelian/penerimaan/:id", element: <PenerimaanBarangPage /> },
      { path: "pembelian/faktur", element: <FakturPembelianPage /> },
      { path: "pembelian/faktur/:id", element: <FakturPembelianPage /> },
      { path: "pembelian/retur", element: <ReturPembelianPage /> },
      { path: "pembelian/retur/:id", element: <ReturPembelianPage /> },
      { path: "pembelian/pembayaran", element: <PembayaranHutangPage /> },
      { path: "pembelian/pembayaran/:id", element: <PembayaranHutangPage /> },
      { path: "pembelian/adjustment", element: <AdjustmentHutangPage /> },
      { path: "pembelian/adjustment/:id", element: <AdjustmentHutangPage /> },

      // Penjualan
      { path: "penjualan/customer", element: <CustomerPage /> },
      { path: "penjualan/customer/:id", element: <CustomerPage /> },
      { path: "penjualan/quotation", element: <QuotationPage /> },
      { path: "penjualan/quotation/:id", element: <QuotationPage /> },
      { path: "penjualan/order", element: <SalesOrderPage /> },
      { path: "penjualan/order/:id", element: <SalesOrderPage /> },
      { path: "penjualan/delivery", element: <DeliveryOrderPage /> },
      { path: "penjualan/delivery/:id", element: <DeliveryOrderPage /> },
      { path: "penjualan/faktur", element: <FakturPenjualanPage /> },
      { path: "penjualan/faktur/:id", element: <FakturPenjualanPage /> },
      { path: "penjualan/retur", element: <ReturPenjualanPage /> },
      { path: "penjualan/retur/:id", element: <ReturPenjualanPage /> },
      { path: "penjualan/penerimaan", element: <PenerimaanPiutangPage /> },
      { path: "penjualan/penerimaan/:id", element: <PenerimaanPiutangPage /> },
      { path: "penjualan/adjustment", element: <AdjustmentPiutangPage /> },
      { path: "penjualan/adjustment/:id", element: <AdjustmentPiutangPage /> },

      // Inventory
      { path: "inventory/item", element: <ItemMasterPage /> },
      { path: "inventory/item/:id", element: <ItemMasterPage /> },
      { path: "inventory/kategori", element: <KategoriItemPage /> },
      { path: "inventory/kategori/:id", element: <KategoriItemPage /> },
      { path: "inventory/gudang", element: <GudangPage /> },
      { path: "inventory/gudang/:id", element: <GudangPage /> },
      { path: "inventory/opname", element: <StockOpnamePage /> },
      { path: "inventory/opname/:id", element: <StockOpnamePage /> },
      { path: "inventory/transfer", element: <TransferBarangPage /> },
      { path: "inventory/transfer/:id", element: <TransferBarangPage /> },
      { path: "inventory/adjustment", element: <AdjustmentStockPage /> },
      { path: "inventory/adjustment/:id", element: <AdjustmentStockPage /> },
      { path: "inventory/kartu", element: <KartuStockPage /> },
      { path: "inventory/laporan", element: <LaporanStockPage /> },

      // Produksi
      { path: "produksi/bom", element: <BOMPage /> },
      { path: "produksi/bom/:id", element: <BOMPage /> },
      { path: "produksi/workorder", element: <WorkOrderPage /> },
      { path: "produksi/workorder/:id", element: <WorkOrderPage /> },
      { path: "produksi/produksi", element: <ProduksiPage /> },
      { path: "produksi/produksi/:id", element: <ProduksiPage /> },
      { path: "produksi/qc", element: <QCPage /> },
      { path: "produksi/qc/:id", element: <QCPage /> },
      { path: "produksi/material-request", element: <MaterialRequestPage /> },
      { path: "produksi/material-request/:id", element: <MaterialRequestPage /> },
      { path: "produksi/waste", element: <WastePage /> },
      { path: "produksi/waste/:id", element: <WastePage /> },
      { path: "produksi/laporan", element: <LaporanProduksiPage /> },

      // Keuangan
      { path: "keuangan/coa", element: <COAPage /> },
      { path: "keuangan/coa/:id", element: <COAPage /> },
      { path: "keuangan/jurnal", element: <JurnalUmumPage /> },
      { path: "keuangan/jurnal/:id", element: <JurnalUmumPage /> },
      { path: "keuangan/kasbank", element: <KasBankPage /> },
      { path: "keuangan/kasbank/:id", element: <KasBankPage /> },
      { path: "keuangan/penerimaan", element: <PenerimaanKasPage /> },
      { path: "keuangan/penerimaan/:id", element: <PenerimaanKasPage /> },
      { path: "keuangan/pengeluaran", element: <PengeluaranKasPage /> },
      { path: "keuangan/pengeluaran/:id", element: <PengeluaranKasPage /> },
      { path: "keuangan/transfer", element: <BankTransferPage /> },
      { path: "keuangan/transfer/:id", element: <BankTransferPage /> },
      { path: "keuangan/rekonsiliasi", element: <RekonsiliasiBankPage /> },
      { path: "keuangan/rekonsiliasi/:id", element: <RekonsiliasiBankPage /> },
      { path: "keuangan/budget", element: <BudgetPage /> },
      { path: "keuangan/budget/:id", element: <BudgetPage /> },
      { path: "keuangan/laporan", element: <LaporanKeuanganPage /> },

      // HR
      { path: "hr/karyawan", element: <KaryawanPage /> },
      { path: "hr/karyawan/:id", element: <KaryawanPage /> },
      { path: "hr/departemen", element: <DepartemenPage /> },
      { path: "hr/departemen/:id", element: <DepartemenPage /> },
      { path: "hr/jabatan", element: <JabatanPage /> },
      { path: "hr/jabatan/:id", element: <JabatanPage /> },
      { path: "hr/absensi", element: <AbsensiPage /> },
      { path: "hr/absensi/:id", element: <AbsensiPage /> },
      { path: "hr/cuti", element: <CutiPage /> },
      { path: "hr/cuti/:id", element: <CutiPage /> },
      { path: "hr/lembur", element: <LemburPage /> },
      { path: "hr/lembur/:id", element: <LemburPage /> },
      { path: "hr/gaji", element: <GajiPage /> },
      { path: "hr/gaji/:id", element: <GajiPage /> },
      { path: "hr/payroll", element: <PayrollPage /> },
      { path: "hr/payroll/:id", element: <PayrollPage /> },
      { path: "hr/laporan", element: <LaporanHRPage /> },

      // Aset
      { path: "aset/tetap", element: <AsetTetapPage /> },
      { path: "aset/tetap/:id", element: <AsetTetapPage /> },
      { path: "aset/kategori", element: <KategoriAsetPage /> },
      { path: "aset/kategori/:id", element: <KategoriAsetPage /> },
      { path: "aset/pembelian", element: <PembelianAsetPage /> },
      { path: "aset/pembelian/:id", element: <PembelianAsetPage /> },
      { path: "aset/penjualan", element: <PenjualanAsetPage /> },
      { path: "aset/penjualan/:id", element: <PenjualanAsetPage /> },
      { path: "aset/depresiasi", element: <DepresiasiPage /> },
      { path: "aset/depresiasi/:id", element: <DepresiasiPage /> },
      { path: "aset/maintenance", element: <MaintenancePage /> },
      { path: "aset/maintenance/:id", element: <MaintenancePage /> },
      { path: "aset/laporan", element: <LaporanAsetPage /> },

      // CRM
      { path: "crm/lead", element: <LeadPage /> },
      { path: "crm/lead/:id", element: <LeadPage /> },
      { path: "crm/opportunity", element: <OpportunityPage /> },
      { path: "crm/opportunity/:id", element: <OpportunityPage /> },
      { path: "crm/activity", element: <ActivityPage /> },
      { path: "crm/activity/:id", element: <ActivityPage /> },
      { path: "crm/campaign", element: <CampaignPage /> },
      { path: "crm/campaign/:id", element: <CampaignPage /> },
      { path: "crm/contact", element: <ContactPage /> },
      { path: "crm/contact/:id", element: <ContactPage /> },
      { path: "crm/laporan", element: <LaporanCRMPage /> },

      // Laporan
      { path: "laporan/labarugi", element: <LabaRugiPage /> },
      { path: "laporan/neraca", element: <NeracaPage /> },
      { path: "laporan/aruskas", element: <ArusKasPage /> },
      { path: "laporan/aging-piutang", element: <AgingPiutangPage /> },
      { path: "laporan/aging-hutang", element: <AgingHutangPage /> },
      { path: "laporan/penjualan-item", element: <PenjualanPerItemPage /> },
      { path: "laporan/pembelian-item", element: <PembelianPerItemPage /> },
      { path: "laporan/custom", element: <CustomReportPage /> },

      // Sistem
      { path: "sistem/user", element: <UserManagementPage /> },
      { path: "sistem/user/:id", element: <UserManagementPage /> },
      { path: "sistem/role", element: <RolePermissionPage /> },
      { path: "sistem/role/:id", element: <RolePermissionPage /> },
      { path: "sistem/company", element: <CompanyProfilePage /> },
      { path: "sistem/preferences", element: <PreferencesPage /> },
      { path: "sistem/audit", element: <AuditLogPage /> },
      { path: "sistem/backup", element: <BackupRestorePage /> },
    ],
  },
]);
