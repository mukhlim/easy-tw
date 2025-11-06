import React from "react";
import { BasePage } from "../../components/BasePage";
import { TrendingUp, Package, Users, DollarSign, ShoppingCart } from "lucide-react";

export const OverviewPage: React.FC = () => {
  const stats = [
    { label: "Total Penjualan", value: "Rp 125.5M", change: "+12.5%", trend: "up", icon: TrendingUp },
    { label: "Total Pembelian", value: "Rp 87.3M", change: "+8.2%", trend: "up", icon: ShoppingCart },
    { label: "Stock Value", value: "Rp 45.2M", change: "-2.1%", trend: "down", icon: Package },
    { label: "Active Customer", value: "1,234", change: "+5.3%", trend: "up", icon: Users },
    { label: "Profit Margin", value: "18.5%", change: "+1.2%", trend: "up", icon: DollarSign },
    { label: "Order Pending", value: "45", change: "-15%", trend: "down", icon: ShoppingCart },
  ];

  return (
    <BasePage title="Dashboard Overview" subtitle="Ringkasan kinerja bisnis hari ini">
      <div className="space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="themed-surface p-6 rounded-lg border border-(--editor-border) hover:border-(--editor-accent)/40 transition">
                <div className="flex items-start justify-between mb-2">
                  <div className="themed-accent/10 p-3 rounded-lg">
                    <Icon size={24} className="themed-accent" />
                  </div>
                  <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                    {stat.change}
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-1">{stat.value}</h3>
                <p className="text-sm themed-text-muted">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="themed-surface p-6 rounded-lg border border-(--editor-border)">
            <h3 className="font-semibold mb-4">Grafik Penjualan Bulanan</h3>
            <div className="h-64 flex items-center justify-center themed-text-muted">
              <p>Chart placeholder - Sales trend akan ditampilkan di sini</p>
            </div>
          </div>
          <div className="themed-surface p-6 rounded-lg border border-(--editor-border)">
            <h3 className="font-semibold mb-4">Top Products</h3>
            <div className="space-y-3">
              {["Product A", "Product B", "Product C", "Product D", "Product E"].map((product, idx) => (
                <div key={idx} className="flex items-center justify-between themed-hover p-2 rounded">
                  <span className="text-sm">{product}</span>
                  <span className="text-sm font-medium themed-accent">{(100 - idx * 15).toFixed(0)}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="themed-surface p-6 rounded-lg border border-(--editor-border)">
          <h3 className="font-semibold mb-4">Aktivitas Terkini</h3>
          <div className="space-y-2">
            {[
              { time: "10 menit lalu", activity: "Order SO-2025-001 diproses", user: "Admin" },
              { time: "25 menit lalu", activity: "Faktur FP-2025-123 dibuat", user: "Finance" },
              { time: "1 jam lalu", activity: "Supplier baru ditambahkan: PT. Maju Jaya", user: "Purchasing" },
              { time: "2 jam lalu", activity: "Stock opname gudang A selesai", user: "Warehouse" },
              { time: "3 jam lalu", activity: "Pembayaran piutang Rp 15.5M diterima", user: "Finance" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 themed-hover rounded">
                <div className="w-2 h-2 rounded-full themed-accent mt-1.5" />
                <div className="flex-1">
                  <p className="text-sm">{item.activity}</p>
                  <p className="text-xs themed-text-muted mt-1">{item.user} • {item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </BasePage>
  );
};

export const SalesDashboardPage: React.FC = () => {
  return (
    <BasePage title="Sales Dashboard" subtitle="Analisis performa penjualan">
      <div className="themed-surface p-6 rounded-lg">
        <p className="themed-text-muted">Dashboard penjualan dengan grafik dan metrik sales akan ditampilkan di sini.</p>
      </div>
    </BasePage>
  );
};

export const FinanceDashboardPage: React.FC = () => {
  return (
    <BasePage title="Finance Dashboard" subtitle="Overview keuangan perusahaan">
      <div className="themed-surface p-6 rounded-lg">
        <p className="themed-text-muted">Dashboard keuangan dengan cash flow, budget vs actual, dan lainnya akan ditampilkan di sini.</p>
      </div>
    </BasePage>
  );
};

export const InventoryDashboardPage: React.FC = () => {
  return (
    <BasePage title="Inventory Dashboard" subtitle="Monitoring stock dan warehouse">
      <div className="themed-surface p-6 rounded-lg">
        <p className="themed-text-muted">Dashboard inventory dengan stock level, slow moving, fast moving akan ditampilkan di sini.</p>
      </div>
    </BasePage>
  );
};

export const ProductionDashboardPage: React.FC = () => {
  return (
    <BasePage title="Production Dashboard" subtitle="Monitoring proses produksi">
      <div className="themed-surface p-6 rounded-lg">
        <p className="themed-text-muted">Dashboard produksi dengan work order status, efficiency, output akan ditampilkan di sini.</p>
      </div>
    </BasePage>
  );
};

export const HRDashboardPage: React.FC = () => {
  return (
    <BasePage title="HR Dashboard" subtitle="Overview data kepegawaian">
      <div className="themed-surface p-6 rounded-lg">
        <p className="themed-text-muted">Dashboard HR dengan headcount, attendance, leave balance akan ditampilkan di sini.</p>
      </div>
    </BasePage>
  );
};
