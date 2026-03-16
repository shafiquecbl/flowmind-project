// THE CORE PRODUCT SCREEN
// Reference: docs/sdlc-phases/phase5_wireframes.md SCR-PHASE-01, SCR-PHASE-02
// Reference: docs/sdlc-phases/phase6_flows.md FLOW-004 (AI Chat), FLOW-005 (Documents)
// Reference: docs/sdlc-phases/phase4_stories.md S3-CHAT-01 through S5-DOC-05

export default function PhaseChatPage({ params }: { params: { id: string; num: string } }) {
  return (
    <div className="flex h-full">
      {/* TODO: Phase sidebar — see SCR-PHASE-01 left sidebar */}
      {/* TODO: Chat panel — see SCR-PHASE-01 chat panel */}
      {/* TODO: Document panel — see SCR-PHASE-02 (opens when doc detected) */}
      <p className="m-auto text-gray-400">
        Phase {params.num} chat — TODO
      </p>
    </div>
  );
}
