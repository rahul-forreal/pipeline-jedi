export default function LogViewerPanel({ log }) {
  return (
    <div className="bg-black p-4 text-green-400 rounded-xl">
      <pre>{log}</pre>
    </div>
  );
}
