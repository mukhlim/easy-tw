import React from "react";
import { BasePage } from "../../components/BasePage";
import { useParams } from "react-router-dom";
import { Plus } from "lucide-react";

export const UserManagementPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail User #${id}` : "User Management"} subtitle="Kelola pengguna sistem" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Tambah User</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `User #${id}` : "daftar user"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const RolePermissionPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Role #${id}` : "Role & Permission"} subtitle="Kelola hak akses" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Tambah Role</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Role #${id}` : "daftar role & permission"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const CompanyProfilePage: React.FC = () => {
  return (
    <BasePage title="Company Profile" subtitle="Informasi perusahaan">
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Company profile akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const PreferencesPage: React.FC = () => {
  return (
    <BasePage title="Preferences" subtitle="Pengaturan sistem">
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">System preferences akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const AuditLogPage: React.FC = () => {
  return (
    <BasePage title="Audit Log" subtitle="Log aktivitas pengguna">
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Audit log akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const BackupRestorePage: React.FC = () => {
  return (
    <BasePage title="Backup & Restore" subtitle="Backup dan restore data">
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Backup & restore tools akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};
