import {
  PieChart,
  Pie,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function ExpenseChart({ data }) {

  return (

    <div className="chart-card">

      <h3>
        Expenses by Category
      </h3>

      <ResponsiveContainer
        width="100%"
        height={300}
      >

        <PieChart>

          <Pie
            data={data}
            dataKey="total_amount"
            nameKey="category"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label
          />

          <Tooltip />

          <Legend />

        </PieChart>

      </ResponsiveContainer>

    </div>

  );
}

export default ExpenseChart;