import { useMemo, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-theme-alpine.css";
import employees from "../data/employees.json";
// import "../index.css"

const Dashboard = () => {
  const [rowData] = useState(employees.employees);

  const columnDefs = useMemo(
    () => [
      {
        field: "id",
        width: 80,
        checkboxSelection: true,
        headerClass: "id-header",
      },
      {
        field: "firstName",
        headerName: "First Name",
        cellStyle: { fontWeight: 500 },
      },
      { field: "lastName", headerName: "Last Name" },
      {
        field: "email",
        headerName: "Email",
        cellRenderer: (params) => (
          <a
            href={`mailto:${params.value}`}
            style={{
              color: "#4a5568",
              textDecoration: "none",
              fontSize: "0.875rem",
            }}
          >
            {params.value}
          </a>
        ),
      },
      {
        field: "department",
        headerName: "Department",
        cellStyle: { fontWeight: 500 },
      },
      { field: "position", headerName: "Position" },
      {
        field: "salary",
        headerName: "Salary",
        valueFormatter: (p) => `₹${p.value.toLocaleString()}`,
        width: 120,
        cellStyle: { fontWeight: 600, color: "#2f855a" },
      },
      { field: "age", headerName: "Age", width: 80 },
      { field: "location", headerName: "Location" },
      {
        field: "performanceRating",
        headerName: "Rating",
        width: 100,
        cellRenderer: (params) => (
          <span
            style={{
              color: params.value >= 4 ? "#38a169" : "#ed8936",
              fontWeight: 600,
            }}
          >
            {params.value.toFixed(1)}
          </span>
        ),
      },
      {
        field: "isActive",
        headerName: "Status",
        width: 100,
        cellRenderer: (params) => (
          <span
            style={{
              padding: "4px 12px",
              borderRadius: "12px",
              fontSize: "0.75rem",
              fontWeight: 600,
              color: params.value ? "#ffffff" : "#a0aec0",
              background: params.value ? "#48bb78" : "#f7fafc",
            }}
          >
            {params.value ? "Active" : "Inactive"}
          </span>
        ),
      },
    ],
    [],
  );

  return (
    <div className="App">
        <div style={{ padding: "2.5rem 2.5rem 1.5rem" }}>
          <h1>Employee Dashboard</h1>
          <div
            style={{
              color: "#718096",
              fontSize: "1.125rem",
              marginTop: "0.5rem",
            }}
          >
            ({rowData.length} employees)
          </div>
        </div>

        <div className="ag-theme-alpine" style={{ height: 650, width: "100%" }}>
          <AgGridReact
            rowData={rowData}
            columnDefs={columnDefs}
            defaultColDef={{
              sortable: true,
              filter: true,
              resizable: true,
              floatingFilter: true,
            }}
            pagination={true}
            paginationPageSize={15}
            animateRows={true}
            suppressRowHoverHighlight={false}
          />
        </div>
    
    </div>
  );
};

export default Dashboard;
