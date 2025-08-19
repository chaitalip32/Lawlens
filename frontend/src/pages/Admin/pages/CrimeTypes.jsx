/** @format */
import React, { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Tooltip,
  Cell,
  Legend,
} from "recharts";

const COLORS = ["#2E86DE", "#E74C3C", "#F1C40F", "#1ABC9C", "#8E44AD"];

export default function CrimeTypes() {
  const [types, setTypes] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/analytics/crime-types");
        const data = await res.json();
        setTypes(data ?? []);
      } catch (err) {
        console.error("Failed to load crime types:", err);
      }
    };
    load();
  }, []);

  return (
    <div className="card">
      <h3>Crime Types Distribution</h3>
      <p className="chart-description">
        This chart shows the proportion of different types of crimes reported
        across all FIRs. Each color represents a unique crime type.
      </p>

      <div className="chart">
        {types && types.length > 0 ? (
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={types}
                dataKey="count"
                nameKey="type"
                cx="50%"
                cy="50%"
                outerRadius={110}
                label={({ name, value }) => `${name}: ${value}`}
              >
                {types.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value, name) => [`${value} cases`, `${name}`]} />
              <Legend
                verticalAlign="bottom"
                align="center"
                iconType="circle"
                wrapperStyle={{ marginTop: "10px" }}
              />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <p className="no-data">No data available</p>
        )}
      </div>
    </div>
  );
}
