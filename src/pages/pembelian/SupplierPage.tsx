import React from "react";
import { BasePage } from "../../components/BasePage";
import { useParams, Link } from "react-router-dom";
import { Plus, Edit, Trash2 } from "lucide-react";

export const SupplierPage: React.FC = () => {
  const { id } = useParams();

  const actions = (
    <>
      <button className="themed-accent px-4 py-2 rounded-lg flex items-center gap-2 hover:opacity-80 transition">
        <Plus size={16} />
        <span>Tambah Supplier</span>
      </button>
    </>
  );

  return (
    <BasePage
      title={id ? `Detail Supplier #${id}` : "Master Supplier"}
      subtitle="Kelola data supplier dan vendor"
      actions={actions}
    >
      {id ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="themed-surface p-4 rounded-lg">
              <h3 className="font-semibold mb-2">Informasi Supplier</h3>
              <div className="space-y-2 text-sm">
                <div><span className="themed-text-muted">Kode:</span> SUP-{id}</div>
                <div><span className="themed-text-muted">Nama:</span> PT. Supplier Example</div>
                <div><span className="themed-text-muted">Alamat:</span> Jl. Contoh No. 123</div>
                <div><span className="themed-text-muted">Telepon:</span> 021-12345678</div>
              </div>
            </div>
            <div className="themed-surface p-4 rounded-lg">
              <h3 className="font-semibold mb-2">Kontak</h3>
              <div className="space-y-2 text-sm">
                <div><span className="themed-text-muted">Email:</span> supplier@example.com</div>
                <div><span className="themed-text-muted">PIC:</span> Budi Santoso</div>
                <div><span className="themed-text-muted">HP PIC:</span> 0812-3456-7890</div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="themed-surface rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="themed-hover">
                <tr>
                  <th className="p-3 text-left">Kode</th>
                  <th className="p-3 text-left">Nama Supplier</th>
                  <th className="p-3 text-left">Kota</th>
                  <th className="p-3 text-left">Telepon</th>
                  <th className="p-3 text-left">Status</th>
                  <th className="p-3 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3, 4, 5].map((i) => (
                  <tr key={i} className="themed-hover border-t border-(--editor-border)">
                    <td className="p-3">
                      <Link to={`/pembelian/supplier/${i}`} className="themed-accent hover:underline">
                        SUP-{String(i).padStart(3, "0")}
                      </Link>
                    </td>
                    <td className="p-3">PT. Supplier {i}</td>
                    <td className="p-3">Jakarta</td>
                    <td className="p-3">021-123456{i}</td>
                    <td className="p-3">
                      <span className="themed-accent px-2 py-1 rounded text-xs">Aktif</span>
                    </td>
                    <td className="p-3">
                      <div className="flex gap-2 justify-center">
                        <button className="p-1 hover:bg-(--editor-accent)/10 rounded">
                          <Edit size={16} />
                        </button>
                        <button className="p-1 hover:bg-(--editor-accent)/10 rounded">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </BasePage>
  );
};
