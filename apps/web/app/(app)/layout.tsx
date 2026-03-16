// Authenticated layout — sidebar + content
// Reference: docs/sdlc-phases/phase5_wireframes.md SCR-DASH-01 sidebar

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen">
      {/* TODO: Implement sidebar — see SCR-DASH-01 UI Elements (sidebar section) */}
      <aside className="w-52 border-r border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 p-3 flex flex-col">
        <div className="font-medium text-sm mb-6">FlowMind</div>
        <nav className="space-y-1 text-sm">
          <a href="/dashboard" className="block px-2 py-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-800">Dashboard</a>
          <a href="/settings" className="block px-2 py-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-800">Settings</a>
        </nav>
      </aside>
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  );
}
