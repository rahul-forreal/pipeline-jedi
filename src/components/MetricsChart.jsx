import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

// export default function MetricsChart({ data }) {
//   return (
//     <LineChart width={400} height={200} data={data}>
//       <XAxis dataKey="name" />
//       <YAxis />
//       <Tooltip />
//       <Line type="monotone" dataKey="success" />
//       <Line type="monotone" dataKey="failed" />
//     </LineChart>
//   );
// }

export default function MetricsChart({ data }) {
  return (
    <div className="bg-gray-800 p-4 rounded-xl">
      <LineChart width={400} height={200} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="success" />
        <Line type="monotone" dataKey="failed" />
      </LineChart>
    </div>
  );
}
