import React from "react";
import { BasePage } from "../../components/BasePage";
import { useParams } from "react-router-dom";
import { Plus } from "lucide-react";

export const PermintaanPembelianPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage
      title={id ? `Detail Permintaan Pembelian #${id}` : "Permintaan Pembelian"}
      subtitle="Purchase Request - pengajuan kebutuhan barang"
      actions={
        <button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2">
          <Plus size={16} />
          Buat Permintaan
        </button>
      }
    >
      <div className="themed-surface p-6 rounded-lg">
        <p className="themed-text-muted">Data {id ? `PR #${id}` : "daftar permintaan pembelian"} akan ditampilkan di sini.</p>
      </div>
    </BasePage>
  );
};

export const OrderPembelianPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage
      title={id ? `Detail Order Pembelian #${id}` : "Order Pembelian"}
      subtitle="Purchase Order ke supplier"
      actions={
        <button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2">
          <Plus size={16} />
          Buat PO
        </button>
      }
    >
      <div className="themed-surface p-6 rounded-lg">
        <p className="themed-text-muted">Data {id ? `PO #${id}` : "daftar purchase order"} akan ditampilkan di sini.</p>
      </div>
    </BasePage>
  );
};

export const PenerimaanBarangPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage
      title={id ? `Detail Penerimaan Barang #${id}` : "Penerimaan Barang"}
      subtitle="Goods Receipt dari supplier"
      actions={
        <button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2">
          <Plus size={16} />
          Terima Barang
        </button>
      }
    >
      <div className="themed-surface p-6 rounded-lg">
        <p className="themed-text-muted">Data {id ? `GR #${id}` : "daftar penerimaan barang"} akan ditampilkan di sini.</p>
      </div>
    </BasePage>
  );
};

export const FakturPembelianPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage
      title={id ? `Detail Faktur Pembelian #${id}` : "Faktur Pembelian"}
      subtitle="Invoice dari supplier"
      actions={
        <button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2">
          <Plus size={16} />
          Input Faktur
        </button>
      }
    >
      <div className="themed-surface p-6 rounded-lg">
        <p className="themed-text-muted">Data {id ? `Invoice #${id}` : "daftar faktur pembelian"} akan ditampilkan di sini.</p>
      </div>
    </BasePage>
  );
};

export const ReturPembelianPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage
      title={id ? `Detail Retur Pembelian #${id}` : "Retur Pembelian"}
      subtitle="Return barang ke supplier"
      actions={
        <button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2">
          <Plus size={16} />
          Buat Retur
        </button>
      }
    >
      <div className="themed-surface p-6 rounded-lg">
        <p className="themed-text-muted">Data {id ? `Retur #${id}` : "daftar retur pembelian"} akan ditampilkan di sini.</p>
      </div>
    </BasePage>
  );
};

export const PembayaranHutangPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage
      title={id ? `Detail Pembayaran Hutang #${id}` : "Pembayaran Hutang"}
      subtitle="Pelunasan hutang ke supplier"
      actions={
        <button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2">
          <Plus size={16} />
          Bayar Hutang
        </button>
      }
    >
      <div className="themed-surface p-6 rounded-lg">
        <p className="themed-text-muted">Data {id ? `Pembayaran #${id}` : "daftar pembayaran hutang"} akan ditampilkan di sini.</p>
      </div>
    </BasePage>
  );
};

export const AdjustmentHutangPage: React.FC = () => {
  const { id } = useParams();
  return (
    <BasePage
      title={id ? `Detail Adjustment Hutang #${id}` : "Adjustment Hutang"}
      subtitle="Koreksi saldo hutang supplier"
      actions={
        <button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2">
          <Plus size={16} />
          Buat Adjustment
        </button>
      }
    >
      <div className="themed-surface p-6 rounded-lg">
        <p className="themed-text-muted">Data {id ? `Adjustment #${id}` : "daftar adjustment hutang"} akan ditampilkan di sini.</p>
      </div>
    </BasePage>
  );
};
