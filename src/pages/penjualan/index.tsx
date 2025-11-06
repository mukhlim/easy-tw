import React from "react";
import { BasePage } from "../../components/BasePage";
import { useParams } from "react-router-dom";
import { Plus } from "lucide-react";

export const CustomerPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Customer #${id}` : "Master Customer"} subtitle="Kelola data customer dan pelanggan" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Tambah Customer</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Customer #${id}` : "daftar customer"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const QuotationPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Quotation #${id}` : "Quotation"} subtitle="Penawaran harga ke customer" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Buat Quotation</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Quotation #${id}` : "daftar quotation"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const SalesOrderPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Sales Order #${id}` : "Sales Order"} subtitle="Pesanan dari customer" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Buat SO</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `SO #${id}` : "daftar sales order"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const DeliveryOrderPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Delivery Order #${id}` : "Delivery Order"} subtitle="Pengiriman barang ke customer" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Buat DO</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `DO #${id}` : "daftar delivery order"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const FakturPenjualanPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Faktur Penjualan #${id}` : "Faktur Penjualan"} subtitle="Invoice ke customer" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Buat Faktur</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Invoice #${id}` : "daftar faktur penjualan"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const ReturPenjualanPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Retur Penjualan #${id}` : "Retur Penjualan"} subtitle="Return dari customer" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Buat Retur</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Retur #${id}` : "daftar retur penjualan"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const PenerimaanPiutangPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Penerimaan Piutang #${id}` : "Penerimaan Piutang"} subtitle="Penerimaan pembayaran dari customer" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Terima Pembayaran</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Penerimaan #${id}` : "daftar penerimaan piutang"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};

export const AdjustmentPiutangPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage title={id ? `Detail Adjustment Piutang #${id}` : "Adjustment Piutang"} subtitle="Koreksi saldo piutang customer" actions={<button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2"><Plus size={16} />Buat Adjustment</button>}>
      <div className="themed-surface p-6 rounded-lg"><p className="themed-text-muted">Data {id ? `Adjustment #${id}` : "daftar adjustment piutang"} akan ditampilkan di sini.</p></div>
    </BasePage>
  );
};
