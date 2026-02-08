// import components
import Box from "../../atoms/Box";

// import types
import type { FetchStatusProps } from "@readlr/validators/components/molecules/FetchStatusProps";

const FetchStatus = ({ lastSync }: FetchStatusProps) => (
  <Box
    className="shrink-0 px-3 py-2.5 border-t border-stroke-soft bg-panel-2 flex items-center gap-2.5"
    aria-label="Fetch status"
  >
    <span
      className="w-2.5 h-2.5 rounded-full bg-[#34c759] shadow-[0_0_0_3px_rgba(52,199,89,0.16)] shrink-0"
      aria-hidden="true"
    />
    <Box className="min-w-0 grid gap-0.5">
      <strong className="text-[13px] font-[850]">Fetched</strong>
      <span className="text-xs text-muted">Last sync: {lastSync}</span>
    </Box>
  </Box>
);

export default FetchStatus;
