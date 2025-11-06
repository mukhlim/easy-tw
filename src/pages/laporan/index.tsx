import React from "react";
import { BasePage } from "../../components/BasePage";

export const LabaRugiPage: React.FC = () => {
  return (
    <BasePage title="Laba Rugi" subtitle="Income Statement / Profit & Loss">
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Laporan laba rugi akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const NeracaPage: React.FC = () => {
  return (
    <BasePage title="Neraca" subtitle="Balance Sheet">
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Laporan neraca akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const ArusKasPage: React.FC = () => {
  return (
    <BasePage title="Arus Kas" subtitle="Cash Flow Statement">
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Laporan arus kas akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const AgingPiutangPage: React.FC = () => {
  return (
    <BasePage title="Aging Piutang" subtitle="Accounts Receivable Aging">
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Aging piutang akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const AgingHutangPage: React.FC = () => {
  return (
    <BasePage title="Aging Hutang" subtitle="Accounts Payable Aging">
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Aging hutang akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const PenjualanPerItemPage: React.FC = () => {
  return (
    <BasePage title="Penjualan per Item" subtitle="Sales by Item Report">
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Laporan penjualan per item akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const PembelianPerItemPage: React.FC = () => {
  return (
    <BasePage title="Pembelian per Item" subtitle="Purchase by Item Report">
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Laporan pembelian per item akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const CustomReportPage: React.FC = () => {
  return (
    <BasePage title="Custom Report" subtitle="Laporan kustom sesuai kebutuhan">
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Custom report builder akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};
