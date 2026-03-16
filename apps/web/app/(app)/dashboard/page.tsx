// Reference: docs/sdlc-phases/phase5_wireframes.md SCR-DASH-01
// Reference: docs/sdlc-phases/phase4_stories.md S1-PROJ-02

export default function DashboardPage() {
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-lg font-medium">Dashboard</h1>
          <p className="text-xs text-gray-500">0 active projects</p>
        </div>
        <button className="text-sm px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100">
          + New project
        </button>
      </div>
      {/* TODO: Implement project list, stats, empty state — see SCR-DASH-01 + SCR-EMPTY-01 */}
      <p className="text-gray-400 text-center mt-20">Dashboard — TODO</p>
    </div>
  );
}
