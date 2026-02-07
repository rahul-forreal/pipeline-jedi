import PipelineStatusCard from "../components/PipelineStatusCard";
import BuildHistoryTable from "../components/BuildHistoryTable";
import LogViewerPanel from "../components/LogViewerPanel";
import MetricsChart from "../components/MetricsChart";
import DeployControl from "../components/DeployControl";

export const registry = {
  pipelineStatus: PipelineStatusCard,
  buildHistory: BuildHistoryTable,
  logs: LogViewerPanel,
  metrics: MetricsChart,
  deploy: DeployControl
};
