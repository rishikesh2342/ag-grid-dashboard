import React, { useState } from "react";

const initialData = [
  { id: 1, name: "Alice", email: "alice@example.com", role: "Admin" },
  { id: 2, name: "Bob", email: "bob@example.com", role: "User" },
  { id: 3, name: "Charlie", email: "charlie@example.com", role: "Moderator" },
  { id: 4, name: "David", email: "david@example.com", role: "User" },
  { id: 5, name: "Eve", email: "eve@example.com", role: "Admin" },
  { id: 6, name: "Frank", email: "frank@example.com", role: "User" },
  { id: 7, name: "Grace", email: "grace@example.com", role: "Moderator" },
  { id: 8, name: "Hank", email: "hank@example.com", role: "User" },
  { id: 9, name: "Ivy", email: "ivy@example.com", role: "Admin" },
  { id: 10, name: "Jack", email: "jack@example.com", role: "Moderator" },
  { id: 11, name: "Karen", email: "karen@example.com", role: "User" },
];

export default function CrudTable() {
  const [data, setData] = useState(initialData);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", role: "" });
  const [searchTerms, setSearchTerms] = useState({ name: "", email: "", role: "" });
  const [sortConfig, setSortConfig] = useState({ key: "", direction: "asc" });

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const handleAdd = () => {
    const newItem = {
      id: Date.now(),
      ...formData,
    };
    setData([...data, newItem]);
    setFormData({ name: "", email: "", role: "" });
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setFormData({ name: item.name, email: item.email, role: item.role });
  };

  const handleSave = () => {
    const updated = data.map((item) =>
      item.id === editingId ? { ...item, ...formData } : item
    );
    setData(updated);
    setEditingId(null);
    setFormData({ name: "", email: "", role: "" });
  };

  const handleDelete = (id) => {
    setData(data.filter((item) => item.id !== id));
  };

  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const sortedData = [...data].sort((a, b) => {
    const { key, direction } = sortConfig;
    if (!key) return 0;

    if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
    if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
    return 0;
  });

  const filteredData = sortedData.filter((item) => {
    return (
      item.name.toLowerCase().includes(searchTerms.name.toLowerCase()) &&
      item.email.toLowerCase().includes(searchTerms.email.toLowerCase()) &&
      item.role.toLowerCase().includes(searchTerms.role.toLowerCase())
    );
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">React CRUD with Search, Sort & Pagination</h2>

      {/* Add/Edit Form */}
      <div className="flex gap-2 mb-4">
        <input
          className="border p-2 flex-1"
          placeholder="Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        <input
          className="border p-2 flex-1"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        <input
          className="border p-2 flex-1"
          placeholder="Role"
          value={formData.role}
          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
        />
        {editingId ? (
          <button className="bg-green-500 text-white px-4 py-2" onClick={handleSave}>
            Save
          </button>
        ) : (
          <button className="bg-blue-500 text-white px-4 py-2" onClick={handleAdd}>
            Add
          </button>
        )}
      </div>

      {/* Search Filters */}
      <div className="flex gap-2 mb-2">
        <input
          className="border p-2 flex-1"
          placeholder="Search Name"
          value={searchTerms.name}
          onChange={(e) => {
            setSearchTerms({ ...searchTerms, name: e.target.value });
            setCurrentPage(1);
          }}
        />
        <input
          className="border p-2 flex-1"
          placeholder="Search Email"
          value={searchTerms.email}
          onChange={(e) => {
            setSearchTerms({ ...searchTerms, email: e.target.value });
            setCurrentPage(1);
          }}
        />
        <input
          className="border p-2 flex-1"
          placeholder="Search Role"
          value={searchTerms.role}
          onChange={(e) => {
            setSearchTerms({ ...searchTerms, role: e.target.value });
            setCurrentPage(1);
          }}
        />
      </div>

      {/* Table */}
      <table className="w-full table-auto border border-collapse border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th
              className="p-2 border cursor-pointer"
              onClick={() => handleSort("name")}
            >
              Name {sortConfig.key === "name" ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
            </th>
            <th
              className="p-2 border cursor-pointer"
              onClick={() => handleSort("email")}
            >
              Email {sortConfig.key === "email" ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
            </th>
            <th
              className="p-2 border cursor-pointer"
              onClick={() => handleSort("role")}
            >
              Role {sortConfig.key === "role" ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
            </th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {paginatedData.length === 0 ? (
            <tr>
              <td className="p-2 border text-center" colSpan="4">
                No records found.
              </td>
            </tr>
          ) : (
            paginatedData.map((item) => (
              <tr key={item.id}>
                <td className="p-2 border">{item.name}</td>
                <td className="p-2 border">{item.email}</td>
                <td className="p-2 border">{item.role}</td>
                <td className="p-2 border space-x-2">
                  <button
                    className="bg-yellow-400 text-white px-3 py-1"
                    onClick={() => handleEdit(item)}
                  >
                    Edit
                  </button>
                  <button
                    className="bg-red-500 text-white px-3 py-1"
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4">
        <div>
          Showing page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
        </div>
        <div className="space-x-2">
          <button
            className="bg-gray-300 px-3 py-1"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Prev
          </button>
          {[...Array(totalPages)].map((_, idx) => (
            <button
              key={idx}
              className={`px-3 py-1 ${currentPage === idx + 1 ? "bg-blue-500 text-white" : "bg-gray-200"}`}
              onClick={() => handlePageChange(idx + 1)}
            >
              {idx + 1}
            </button>
          ))}
          <button
            className="bg-gray-300 px-3 py-1"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
