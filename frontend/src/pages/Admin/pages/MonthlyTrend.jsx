/** @format */
import React, { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function MonthlyTrend() {
  const [monthly, setMonthly] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/analytics/monthly");
        const data = await res.json();
        setMonthly(data ?? []);
      } catch (err) {
        console.error("Failed to load monthly data:", err);
      }
    };
    load();
  }, []);

  return (
    <div className="card">
      <h3>FIRs per Month</h3>
      <div className="chart">
        {monthly && monthly.length > 0 ? (
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={monthly}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="count"
                stroke="#2E86DE"
                strokeWidth={2}
                dot
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <p className="no-data">No data available</p>
        )}
      </div>
    </div>
  );
}
