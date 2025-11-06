import React from "react";
import { BasePage } from "../../components/BasePage";
import { useParams } from "react-router-dom";
import { Plus } from "lucide-react";

export const AsetTetapPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Aset #${id}` : "Aset Tetap"} subtitle="Fixed asset register" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Tambah Aset</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Aset #${id}` : "daftar aset tetap"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const KategoriAsetPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Kategori #${id}` : "Kategori Aset"} subtitle="Klasifikasi aset" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Tambah Kategori</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Kategori #${id}` : "daftar kategori aset"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const PembelianAsetPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Pembelian #${id}` : "Pembelian Aset"} subtitle="Akuisisi aset baru" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Beli Aset</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Pembelian #${id}` : "daftar pembelian aset"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const PenjualanAsetPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Penjualan #${id}` : "Penjualan Aset"} subtitle="Disposal dan penjualan aset" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Jual Aset</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Penjualan #${id}` : "daftar penjualan aset"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const DepresiasiPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Depresiasi #${id}` : "Depresiasi"} subtitle="Penyusutan aset tetap" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Hitung Depresiasi</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Depresiasi #${id}` : "daftar depresiasi"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const MaintenancePage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Maintenance #${id}` : "Maintenance"} subtitle="Pemeliharaan aset" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Schedule Maintenance</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Maintenance #${id}` : "daftar maintenance"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const LaporanAsetPage: React.FC = () => {
  return (
    <BasePage title="Laporan Aset" subtitle="Laporan aset tetap dan depresiasi">
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Laporan aset akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};
