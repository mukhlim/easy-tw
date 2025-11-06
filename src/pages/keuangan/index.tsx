import React from "react";
import { BasePage } from "../../components/BasePage";
import { useParams } from "react-router-dom";
import { Plus } from "lucide-react";

export const COAPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail COA #${id}` : "Chart of Account"} subtitle="Master akun keuangan" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Tambah Akun</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Akun #${id}` : "chart of account"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const JurnalUmumPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Jurnal #${id}` : "Jurnal Umum"} subtitle="General journal entry" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Buat Jurnal</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Jurnal #${id}` : "daftar jurnal umum"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const KasBankPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Kas/Bank #${id}` : "Kas & Bank"} subtitle="Master akun kas dan bank" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Tambah Akun</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Akun #${id}` : "daftar kas & bank"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const PenerimaanKasPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Penerimaan Kas #${id}` : "Penerimaan Kas"} subtitle="Cash/bank in" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Terima Kas</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Penerimaan #${id}` : "daftar penerimaan kas"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const PengeluaranKasPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Pengeluaran Kas #${id}` : "Pengeluaran Kas"} subtitle="Cash/bank out" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Keluarkan Kas</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Pengeluaran #${id}` : "daftar pengeluaran kas"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const BankTransferPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Transfer #${id}` : "Bank Transfer"} subtitle="Transfer antar kas/bank" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Transfer</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Transfer #${id}` : "daftar bank transfer"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const RekonsiliasiBankPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Rekonsiliasi #${id}` : "Rekonsiliasi Bank"} subtitle="Bank reconciliation" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Buat Rekon</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Rekonsiliasi #${id}` : "daftar rekonsiliasi"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const BudgetPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Budget #${id}` : "Budget"} subtitle="Anggaran dan perencanaan keuangan" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Buat Budget</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Budget #${id}` : "daftar budget"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const LaporanKeuanganPage: React.FC = () => {
  return (
    <BasePage title="Laporan Keuangan" subtitle="Laporan finansial perusahaan">
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Laporan keuangan akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};
