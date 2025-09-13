import React, { useState, useMemo, useEffect } from "react";
import { MusicContract } from "../../types/Contract";
import "./ContractsGrid.css";

interface ContractsGridProps {
  contracts: MusicContract[];
  pageSize?: number;
}

type SortOrder = "asc" | "desc" | null;

const ContractsGrid: React.FC<ContractsGridProps> = ({
  contracts,
  pageSize = 5,
}) => {
  const [search, setSearch] = useState("");
  const [sortColumn, setSortColumn] = useState<keyof MusicContract | null>(
    null
  );
  const [sortOrder, setSortOrder] = useState<SortOrder>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Reset to first page on search or contracts change
  useEffect(() => {
    setCurrentPage(1);
  }, [search, contracts]);

  // Filter
  const filteredContracts = useMemo(() => {
    return contracts.filter(
      (c) =>
        c.Artist.toLowerCase().includes(search.toLowerCase()) ||
        c.Title.toLowerCase().includes(search.toLowerCase())
    );
  }, [contracts, search]);

  // Order
  const sortedContracts = useMemo(() => {
    if (!sortColumn || !sortOrder) return filteredContracts;
    return [...filteredContracts].sort((a, b) => {
      const aVal = a[sortColumn] || "";
      const bVal = b[sortColumn] || "";
      return sortOrder === "asc"
        ? String(aVal).localeCompare(String(bVal))
        : String(bVal).localeCompare(String(aVal));
    });
  }, [filteredContracts, sortColumn, sortOrder]);

  // Paginación
  const totalPages = Math.ceil(sortedContracts.length / pageSize);
  const paginatedContracts = sortedContracts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleSort = (col: keyof MusicContract) => {
    if (sortColumn === col) {
      setSortOrder(
        sortOrder === "asc" ? "desc" : sortOrder === "desc" ? null : "asc"
      );
    } else {
      setSortColumn(col);
      setSortOrder("asc");
    }
    setCurrentPage(1);
  };

  return (
    <div className="contracts-grid-wrapper">
      <div className="controls">
        <input
          type="text"
          placeholder="Search Artist or Title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        <span className="total-count">
          Total contracts: {filteredContracts.length}
        </span>
      </div>

      <table className="contracts-table">
        <thead>
          <tr>
            {["Artist", "Title", "Usages", "StartDate", "EndDate"].map((col) => (
              <th key={col} onClick={() => handleSort(col as keyof MusicContract)}>
                {col}
                {sortColumn === col &&
                  (sortOrder === "asc"
                    ? " ▲"
                    : sortOrder === "desc"
                    ? " ▼"
                    : "")}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {paginatedContracts.length === 0 && (
            <tr>
              <td colSpan={5} className="no-data">
                No matching contracts.
              </td>
            </tr>
          )}
          {paginatedContracts.map((c, i) => (
            <tr key={i} className={i % 2 === 0 ? "even" : "odd"}>
              <td>{c.Artist}</td>
              <td>{c.Title}</td>
              <td>{c.Usages.join(", ")}</td>
              <td>{c.StartDate}</td>
              <td>{c.EndDate || "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {totalPages > 1 && (
        <div className="pagination">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
          >
            Prev
          </button>
          <span>
            Page {currentPage} / {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default ContractsGrid;
