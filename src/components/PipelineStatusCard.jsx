export default function PipelineStatusCard({ builds }) {
  const failed = builds.filter(b => b.status === "failed").length;

  return (
    <div className="p-4 bg-gray-900 text-white rounded-xl">
      <h2 className="text-xl font-bold">Pipeline Status</h2>
      <p>Failed Builds: {failed}</p>
    </div>
  );
}
