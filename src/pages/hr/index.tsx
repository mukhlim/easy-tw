import React from "react";
import { BasePage } from "../../components/BasePage";
import { useParams } from "react-router-dom";
import { Plus } from "lucide-react";

export const KaryawanPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Karyawan #${id}` : "Master Karyawan"} subtitle="Data karyawan dan pegawai" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Tambah Karyawan</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Karyawan #${id}` : "daftar karyawan"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const DepartemenPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Departemen #${id}` : "Master Departemen"} subtitle="Struktur departemen" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Tambah Departemen</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Departemen #${id}` : "daftar departemen"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const JabatanPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Jabatan #${id}` : "Master Jabatan"} subtitle="Posisi dan jabatan" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Tambah Jabatan</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Jabatan #${id}` : "daftar jabatan"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const AbsensiPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Absensi #${id}` : "Absensi"} subtitle="Kehadiran karyawan" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Input Absensi</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Absensi #${id}` : "daftar absensi"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const CutiPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Cuti #${id}` : "Cuti & Izin"} subtitle="Permohonan cuti dan izin" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Ajukan Cuti</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Cuti #${id}` : "daftar cuti & izin"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const LemburPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Lembur #${id}` : "Lembur"} subtitle="Pencatatan waktu lembur" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Catat Lembur</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Lembur #${id}` : "daftar lembur"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const GajiPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Gaji #${id}` : "Gaji & Tunjangan"} subtitle="Komponen gaji karyawan" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Set Gaji</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Gaji #${id}` : "daftar gaji & tunjangan"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const PayrollPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Payroll #${id}` : "Payroll"} subtitle="Proses penggajian" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Proses Payroll</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Payroll #${id}` : "daftar payroll"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const LaporanHRPage: React.FC = () => {
  return (
    <BasePage title="Laporan HR" subtitle="Laporan kepegawaian">
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Laporan HR akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};
