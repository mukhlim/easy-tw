import React from "react";
import { BasePage } from "../../components/BasePage";
import { useParams } from "react-router-dom";
import { Plus } from "lucide-react";

export const BOMPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail BOM #${id}` : "Bill of Material"} subtitle="Formula produksi dan kebutuhan material" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Tambah BOM</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `BOM #${id}` : "daftar bill of material"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const WorkOrderPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Work Order #${id}` : "Work Order"} subtitle="Perintah kerja produksi" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Buat WO</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `WO #${id}` : "daftar work order"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const ProduksiPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Produksi #${id}` : "Produksi"} subtitle="Eksekusi dan monitoring produksi" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Mulai Produksi</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Produksi #${id}` : "daftar produksi"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const QCPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail QC #${id}` : "Quality Control"} subtitle="Inspeksi kualitas produk" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Buat QC</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `QC #${id}` : "daftar quality control"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const MaterialRequestPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Material Request #${id}` : "Material Request"} subtitle="Permintaan material untuk produksi" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Buat Request</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `MR #${id}` : "daftar material request"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const WastePage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Waste #${id}` : "Waste/Scrap"} subtitle="Pencatatan limbah dan scrap produksi" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Catat Waste</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Waste #${id}` : "daftar waste/scrap"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const LaporanProduksiPage: React.FC = () => {
  return (
    <BasePage title="Laporan Produksi" subtitle="Analisis produktivitas dan efisiensi">
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Laporan produksi akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};
