import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function InventoryChart({ items }) {
  const chartData = items.map((item) => ({
    name: item.itemName,
    quantity: item.quantity,
  }));

  return (
    <div className="card p-3 mb-3">
      <h5>Inventory Analytics</h5>

      <ResponsiveContainer
        width="100%"
        height={300}
      >
        <BarChart data={chartData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="quantity" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default InventoryChart;