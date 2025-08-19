import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

const FIRResolutionRate = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/analytics/fir-resolution");
        const { solved, pending } = res.data;

        // Convert to chart format
        setData([
          { name: "Solved", value: solved },
          { name: "Pending", value: pending }
        ]);
      } catch (err) {
        console.error("Failed to load FIR Resolution Rate:", err);
      }
    };

    fetchData();
  }, []);

  const COLORS = ["#28a745", "#dc3545"]; // green, red

  // Calculate percentage
  const total = data.reduce((sum, entry) => sum + entry.value, 0);
  const solvedPercent = total > 0 ? Math.round((data[0]?.value / total) * 100) : 0;

  return (
    <div className="chart-card">
      <h3>FIR Resolution Rate</h3>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={5}
            dataKey="value"
            label
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
      {/* Show % in center below chart */}
      <div style={{ textAlign: "center", marginTop: "-40px", fontSize: "18px", fontWeight: "bold" }}>
        {solvedPercent}% Solved
      </div>
    </div>
  );
};

export default FIRResolutionRate;
