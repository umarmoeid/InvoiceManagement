import React, { useState } from "react";

type Invoice = {
  id: string;
  name: string;
  month: string;
  currency: string;
  amount: number;
  link: string;
  status: string;
};

const initialRows: Invoice[] = [
  { id: "INV-0001", name: "John Doe", month: "January", currency: "USD", amount: 200, link: "#", status: "Paid" },
  { id: "INV-0002", name: "Jane Smith", month: "February", currency: "EUR", amount: 300, link: "#", status: "Unpaid" },
];

export default function InvoiceManagement() {
  const [rows, setRows] = useState<Invoice[]>(initialRows);
  const [search, setSearch] = useState("");

  // Filter rows based on search
  const filteredRows = rows.filter(
    (row) =>
      row.id.toLowerCase().includes(search.toLowerCase()) ||
      row.name.toLowerCase().includes(search.toLowerCase()) ||
      row.month.toLowerCase().includes(search.toLowerCase()) ||
      row.currency.toLowerCase().includes(search.toLowerCase()) ||
      row.status.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ width: "90%", margin: "0 auto", padding: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h2>Invoice Management</h2>
        <button style={{ padding: "6px 12px", borderRadius: "4px", border: "1px solid #000" }}>Sign Off</button>
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "20px" }}>
        <div style={{ position: "relative" }}>
          <span style={{ position: "absolute", left: "8px", top: "50%", transform: "translateY(-50%)" }}>🔍</span>
          <input
            type="text"
            placeholder="Search…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ padding: "6px 6px 6px 28px", borderRadius: "4px", border: "1px solid #ccc" }}
          />
        </div>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ backgroundColor: "#f0f0f0" }}>
            <th style={tableHeaderStyle}>Invoice ID</th>
            <th style={tableHeaderStyle}>Name</th>
            <th style={tableHeaderStyle}>Month</th>
            <th style={tableHeaderStyle}>Currency</th>
            <th style={tableHeaderStyle}>Amount</th>
            <th style={tableHeaderStyle}>Link</th>
            <th style={tableHeaderStyle}>Status</th>
          </tr>
        </thead>
        <tbody>
          {filteredRows.map((row) => (
            <tr key={row.id} style={{ textAlign: "center", borderBottom: "1px solid #ccc" }}>
              <td style={tableCellStyle}>{row.id}</td>
              <td style={tableCellStyle}>{row.name}</td>
              <td style={tableCellStyle}>{row.month}</td>
              <td style={tableCellStyle}>{row.currency}</td>
              <td style={tableCellStyle}>{row.amount}</td>
              <td style={tableCellStyle}>
                <a href={row.link} style={{ color: "blue" }}>
                  Link
                </a>
              </td>
              <td style={tableCellStyle}>
                <span
                  style={{
                    backgroundColor: row.status === "Paid" ? "#C8E6C9" : "#FFF9C4",
                    padding: "4px 8px",
                    borderRadius: "4px",
                    display: "inline-block",
                  }}
                >
                  {row.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const tableHeaderStyle: React.CSSProperties = {
  padding: "8px",
  border: "1px solid #ccc",
};

const tableCellStyle: React.CSSProperties = {
  padding: "8px",
  border: "1px solid #ccc",
};
