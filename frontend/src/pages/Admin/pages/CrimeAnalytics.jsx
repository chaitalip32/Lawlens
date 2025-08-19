import React from "react";
import AdminLayout from "../layouts/AdminLayout";
import MonthlyTrend from "./MonthlyTrend";
import CrimeTypes from "./CrimeTypes";
import "../styles/analytics.css"; // ✅ Import the CSS

export default function CrimeAnalytics() {
  return (
    <AdminLayout>
      <div className="analytics-container">
        <h2 className="analytics-title">Crime Analytics</h2>
        <div className="charts-grid">
          <MonthlyTrend />
          <CrimeTypes />
        </div>
      </div>
    </AdminLayout>
  );
}
