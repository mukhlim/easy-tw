import RootLayout from "./layouts/RootLayout";

function App() {
  return (
    <RootLayout
      footer={<div>© 2025 Greatsoft — All rights reserved</div>}
    >
      <h2 className="text-2xl font-semibold mb-4">Responsive Sidebar</h2>
  <p className="mb-6" style={{ color: 'var(--theme-text-tertiary)' }}>
        Sidebar sekarang auto-collapse di mobile. Coba resize layar atau klik ikon ☰ di header.
      </p>

      <div className="space-y-4">
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="p-4 rounded-lg border"
            style={{
              background: 'var(--theme-bg-secondary)',
              borderColor: 'var(--theme-border-tertiary)'
            }}
          >
            Item ke-{i + 1}
          </div>
        ))}
      </div>
    </RootLayout>
  );
}

export default App;
