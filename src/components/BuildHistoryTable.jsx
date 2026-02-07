export default function BuildHistoryTable({ builds }) {
  return (
    <div className="bg-gray-800 p-4 rounded-xl">
      <h2 className="text-xl mb-2">Build History</h2>

      <table className="w-full">
        <thead>
          <tr className="text-gray-400">
            <th>ID</th>
            <th>Status</th>
            <th>Branch</th>
          </tr>
        </thead>

        <tbody>
          {builds.map(b => (
            <tr key={b.id} className="border-t border-gray-700">
              <td>{b.id}</td>
              <td
                className={
                  b.status === "failed"
                    ? "text-red-400"
                    : b.status === "success"
                    ? "text-green-400"
                    : "text-yellow-400"
                }
              >
                {b.status}
              </td>
              <td>{b.branch}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
