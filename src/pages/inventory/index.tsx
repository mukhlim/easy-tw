import React from "react";
import { BasePage } from "../../components/BasePage";
import { useParams } from "react-router-dom";
import { Plus } from "lucide-react";

export const ItemMasterPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Item #${id}` : "Item Master"} subtitle="Kelola master data barang" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Tambah Item</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Item #${id}` : "daftar item"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const KategoriItemPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Kategori #${id}` : "Kategori Item"} subtitle="Klasifikasi barang" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Tambah Kategori</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Kategori #${id}` : "daftar kategori"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const GudangPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Gudang #${id}` : "Master Gudang"} subtitle="Kelola warehouse dan lokasi penyimpanan" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Tambah Gudang</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Gudang #${id}` : "daftar gudang"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const StockOpnamePage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Stock Opname #${id}` : "Stock Opname"} subtitle="Penghitungan fisik stock" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Mulai Opname</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Opname #${id}` : "daftar stock opname"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const TransferBarangPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Transfer #${id}` : "Transfer Barang"} subtitle="Transfer antar gudang" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Buat Transfer</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Transfer #${id}` : "daftar transfer barang"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const AdjustmentStockPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Adjustment Stock #${id}` : "Adjustment Stock"} subtitle="Koreksi stock barang" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Buat Adjustment</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Adjustment #${id}` : "daftar adjustment stock"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const KartuStockPage: React.FC = () => {
  return (
    <BasePage title="Kartu Stock" subtitle="Mutasi stock per item">
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Kartu stock per item akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const LaporanStockPage: React.FC = () => {
  return (
    <BasePage title="Laporan Stock" subtitle="Laporan posisi stock">
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Laporan stock akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};
