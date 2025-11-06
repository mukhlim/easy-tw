import React from "react";
import { BasePage } from "../../components/BasePage";
import { useParams } from "react-router-dom";
import { Plus } from "lucide-react";

export const LeadPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Lead #${id}` : "Lead"} subtitle="Prospek dan calon customer" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Tambah Lead</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Lead #${id}` : "daftar lead"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const OpportunityPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Opportunity #${id}` : "Opportunity"} subtitle="Peluang penjualan" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Tambah Opportunity</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Opportunity #${id}` : "daftar opportunity"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const ActivityPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Activity #${id}` : "Activity"} subtitle="Interaksi dengan customer" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Log Activity</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Activity #${id}` : "daftar activity"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const CampaignPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Campaign #${id}` : "Campaign"} subtitle="Kampanye marketing" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Buat Campaign</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Campaign #${id}` : "daftar campaign"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const ContactPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Contact #${id}` : "Contact"} subtitle="Kontak dan PIC customer" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Tambah Contact</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Contact #${id}` : "daftar contact"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const LaporanCRMPage: React.FC = () => {
  return (
    <BasePage title="Laporan CRM" subtitle="Analisis pipeline dan konversi">
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Laporan CRM akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};
