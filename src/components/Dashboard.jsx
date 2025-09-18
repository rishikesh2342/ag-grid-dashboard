import React, { useMemo, useRef, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import employeesData from "../data/employees.json";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

/* Simple status badge renderer */
const StatusRenderer = (props) => {
  const active = props.value;
  return (
    <span className={`badge ${active ? "badge-active" : "badge-inactive"}`}>
      {active ? "Active" : "Inactive"}
    </span>
  );
};


export default function Dashboard() {
  const gridRef = useRef();
  const [quickFilter, setQuickFilter] = useState("");

  const rowData = useMemo(() => employeesData.employees, []);

  const columnDefs = useMemo(
    () => [
      {
        headerName: "Name",
        field: "fullName",
        valueGetter: (params) =>
          `${params.data.firstName} ${params.data.lastName}`,
        sortable: true,
        filter: "agTextColumnFilter",
        flex: 1,
      },
      {
        headerName: "Email",
        field: "email",
        sortable: true,
        filter: "agTextColumnFilter",
        flex: 1.6,
      },
      {
        headerName: "Department",
        field: "department",
        filter: "agSetColumnFilter",
        sortable: true,
      },
      {
        headerName: "Position",
        field: "position",
        filter: "agTextColumnFilter",
        sortable: true,
        flex: 1,
      },
      {
        headerName: "Location",
        field: "location",
        filter: "agSetColumnFilter",
      },
      {
        headerName: "Salary (USD)",
        field: "salary",
        sortable: true,
        filter: "agNumberColumnFilter",
        valueFormatter: (params) =>
          params.value ? params.value.toLocaleString() : "",
      },
      {
        headerName: "Hire Date",
        field: "hireDate",
        sortable: true,
        filter: "agDateColumnFilter",
      },
      {
        headerName: "Age",
        field: "age",
        sortable: true,
        filter: "agNumberColumnFilter",
      },
      {
        headerName: "Rating",
        field: "performanceRating",
        sortable: true,
        filter: "agNumberColumnFilter",
      },
      {
        headerName: "Projects",
        field: "projectsCompleted",
        sortable: true,
        filter: "agNumberColumnFilter",
      },
      { headerName: "Manager", field: "manager", filter: "agTextColumnFilter" },
      {
        headerName: "Active",
        field: "isActive",
        cellRenderer: StatusRenderer,
        filter: "agSetColumnFilter",
        width: 120,
      },
    ],
    []
  );

  const defaultColDef = useMemo(
    () => ({
      resizable: true,
      minWidth: 100,
      sortable: true,
      filter: true,
      floatingFilter: true,
    }),
    []
  );

  function onExportCSV() {
    gridRef.current.api.exportDataAsCsv({ fileName: "employees.csv" });
  }

  function onSizeColumnsToFit() {
    gridRef.current.api.sizeColumnsToFit();
  }

  return (
    <div className="dashboard">
      <div className="controls">
        <div className="left-controls">
          <input
            className="search"
            placeholder="Quick search (name, email, dept...)"
            value={quickFilter}
            onChange={(e) => {
              setQuickFilter(e.target.value);
              gridRef.current.api.setQuickFilter(e.target.value);
            }}
          />
          <button className="btn" onClick={onSizeColumnsToFit}>
            Fit columns
          </button>
          <button className="btn" onClick={onExportCSV}>
            Export CSV
          </button>
        </div>
        <div className="right-controls">
          <div className="summary">
            <strong>{rowData.length}</strong> employees
          </div>
        </div>
      </div>

      <div className="ag-theme-alpine grid-wrapper">
        <AgGridReact
          ref={gridRef}
          rowData={rowData}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          pagination={true}
          paginationPageSize={10}
          rowSelection="multiple"
          animateRows={true}
          suppressRowClickSelection={true}
        />
      </div>
    </div>
  );
}
