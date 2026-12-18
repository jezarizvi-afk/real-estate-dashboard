import { useState } from "react";
import {
  Building2,
  Home,
  Users,
  DollarSign,
  Search,
  Plus,
  MapPin,
  CheckCircle2,
  Clock,
  TrendingUp,
} from "lucide-react";

const INITIAL_PROPERTIES = [
  {
    id: 1,
    title: "Oceanview Penthouse",
    location: "Colombo 03",
    type: "Apartment",
    price: "$420,000",
    status: "Available",
    agent: "Nimal Perera",
  },
  {
    id: 2,
    title: "Garden Courtyard Villa",
    location: "Rajagiriya",
    type: "Villa",
    price: "$610,000",
    status: "Pending",
    agent: "Kavindi Silva",
  },
  {
    id: 3,
    title: "Harbor Commercial Suite",
    location: "Fort, Colombo",
    type: "Commercial",
    price: "$890,000",
    status: "Sold",
    agent: "Roshan Fernando",
  },
  {
    id: 4,
    title: "Hillside Family Residence",
    location: "Kandy",
    type: "House",
    price: "$275,000",
    status: "Available",
    agent: "Ayesha Rahman",
  },
];

export default function App() {
  const [properties, setProperties] = useState(INITIAL_PROPERTIES);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProp, setNewProp] = useState({
    title: "",
    location: "",
    type: "Apartment",
    price: "",
    agent: "",
  });

  const filtered = properties.filter((item) => {
    const matchesQuery =
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.location.toLowerCase().includes(query.toLowerCase()) ||
      item.agent.toLowerCase().includes(query.toLowerCase());
    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;
    return matchesQuery && matchesStatus;
  });

  const handleAddProperty = (e) => {
    e.preventDefault();
    if (!newProp.title.trim() || !newProp.location.trim()) return;
    setProperties((prev) => [
      {
        id: Date.now(),
        title: newProp.title.trim(),
        location: newProp.location.trim(),
        type: newProp.type,
        price: newProp.price.trim() || "$300,000",
        status: "Available",
        agent: newProp.agent.trim() || "Unassigned",
      },
      ...prev,
    ]);
    setNewProp({
      title: "",
      location: "",
      type: "Apartment",
      price: "",
      agent: "",
    });
    setShowAddForm(false);
  };

  const cycleStatus = (id) => {
    const order = ["Available", "Pending", "Sold"];
    setProperties((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const next = order[(order.indexOf(p.status) + 1) % order.length];
        return { ...p, status: next };
      })
    );
  };

  const availableCount = properties.filter((p) => p.status === "Available").length;
  const pendingCount = properties.filter((p) => p.status === "Pending").length;
  const soldCount = properties.filter((p) => p.status === "Sold").length;

  return (
    <div style={styles.shell}>
      <aside style={styles.sidebar}>
        <div style={styles.brand}>
          <Building2 size={24} />
          <div>
            <div style={styles.brandTitle}>EstateAdmin</div>
            <div style={styles.brandSub}>Portfolio Console</div>
          </div>
        </div>

        <nav style={styles.nav}>
          <div style={{ ...styles.navItem, ...styles.navActive }}>
            <Home size={18} />
            <span>Dashboard</span>
          </div>
          <div style={styles.navItem}>
            <Building2 size={18} />
            <span>Listings ({properties.length})</span>
          </div>
          <div style={styles.navItem}>
            <Users size={18} />
            <span>Agents</span>
          </div>
          <div style={styles.navItem}>
            <TrendingUp size={18} />
            <span>Analytics</span>
          </div>
        </nav>
      </aside>

      <main style={styles.main}>
        <header style={styles.header}>
          <div>
            <h1 style={styles.h1}>Real Estate Admin Dashboard</h1>
            <p style={styles.subtitle}>
              Manage active listings, viewing status, and sales pipeline.
            </p>
          </div>
          <button
            type="button"
            style={styles.primaryBtn}
            onClick={() => setShowAddForm((v) => !v)}
          >
            <Plus size={18} />
            <span>{showAddForm ? "Close Form" : "Add Property"}</span>
          </button>
        </header>

        <section style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div style={styles.statTop}>
              <span>Total Listings</span>
              <Building2 size={18} />
            </div>
            <div style={styles.statValue}>{properties.length}</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statTop}>
              <span>Available</span>
              <CheckCircle2 size={18} />
            </div>
            <div style={styles.statValue}>{availableCount}</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statTop}>
              <span>Pending Offers</span>
              <Clock size={18} />
            </div>
            <div style={styles.statValue}>{pendingCount}</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statTop}>
              <span>Closed / Sold</span>
              <DollarSign size={18} />
            </div>
            <div style={styles.statValue}>{soldCount}</div>
          </div>
        </section>

        {showAddForm && (
          <form style={styles.formCard} onSubmit={handleAddProperty}>
            <h2 style={styles.h2}>New Property Listing</h2>
            <div style={styles.formGrid}>
              <input
                style={styles.input}
                placeholder="Property title (e.g., Sky Loft)"
                value={newProp.title}
                onChange={(e) => setNewProp({ ...newProp, title: e.target.value })}
                required
              />
              <input
                style={styles.input}
                placeholder="Location (e.g., Colombo 07)"
                value={newProp.location}
                onChange={(e) =>
                  setNewProp({ ...newProp, location: e.target.value })
                }
                required
              />
              <select
                style={styles.input}
                value={newProp.type}
                onChange={(e) => setNewProp({ ...newProp, type: e.target.value })}
              >
                <option>Apartment</option>
                <option>Villa</option>
                <option>House</option>
                <option>Commercial</option>
              </select>
              <input
                style={styles.input}
                placeholder="Price (e.g., $480,000)"
                value={newProp.price}
                onChange={(e) => setNewProp({ ...newProp, price: e.target.value })}
              />
              <input
                style={styles.input}
                placeholder="Assigned agent"
                value={newProp.agent}
                onChange={(e) => setNewProp({ ...newProp, agent: e.target.value })}
              />
              <button type="submit" style={styles.primaryBtn}>
                Save Listing
              </button>
            </div>
          </form>
        )}

        <section style={styles.tableCard}>
          <div style={styles.toolbar}>
            <div style={styles.searchBox}>
              <Search size={16} />
              <input
                style={styles.searchInput}
                placeholder="Search property, city, or agent..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div style={styles.filters}>
              {["All", "Available", "Pending", "Sold"].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  style={{
                    ...styles.filterBtn,
                    ...(statusFilter === status ? styles.filterActive : {}),
                  }}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div style={{ overflowX: "auto" }}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Property</th>
                  <th style={styles.th}>Location</th>
                  <th style={styles.th}>Type</th>
                  <th style={styles.th}>Price</th>
                  <th style={styles.th}>Agent</th>
                  <th style={styles.th}>Status (click to toggle)</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr key={item.id}>
                    <td style={styles.td}>
                      <strong>{item.title}</strong>
                    </td>
                    <td style={styles.td}>
                      <span style={styles.inlineIcon}>
                        <MapPin size={14} />
                        {item.location}
                      </span>
                    </td>
                    <td style={styles.td}>{item.type}</td>
                    <td style={styles.td}>{item.price}</td>
                    <td style={styles.td}>{item.agent}</td>
                    <td style={styles.td}>
                      <button
                        type="button"
                        onClick={() => cycleStatus(item.id)}
                        style={styles.statusBadge(item.status)}
                      >
                        {item.status}
                      </button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} style={{ ...styles.td, textAlign: "center" }}>
                      No matching properties found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

const styles = {
  shell: {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "system-ui, -apple-system, sans-serif",
    background: "#f4f6f9",
    color: "#111827",
  },
  sidebar: {
    width: 240,
    background: "#0f172a",
    color: "#f8fafc",
    padding: 24,
    display: "flex",
    flexDirection: "column",
    gap: 32,
  },
  brand: { display: "flex", alignItems: "center", gap: 12 },
  brandTitle: { fontWeight: 700, fontSize: 18 },
  brandSub: { fontSize: 12, color: "#94a3b8" },
  nav: { display: "flex", flexDirection: "column", gap: 8 },
  navItem: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "10px 12px",
    borderRadius: 8,
    color: "#cbd5e1",
    fontSize: 14,
  },
  navActive: { background: "#1e293b", color: "#fff", fontWeight: 600 },
  main: { flex: 1, padding: 28, display: "flex", flexDirection: "column", gap: 20 },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 12,
  },
  h1: { margin: 0, fontSize: 24 },
  h2: { margin: "0 0 12px", fontSize: 16 },
  subtitle: { margin: "4px 0 0", color: "#64748b", fontSize: 14 },
  primaryBtn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    padding: "10px 16px",
    fontWeight: 600,
    cursor: "pointer",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: 14,
  },
  statCard: {
    background: "#fff",
    borderRadius: 12,
    padding: 18,
    border: "1px solid #e2e8f0",
  },
  statTop: {
    display: "flex",
    justifyContent: "space-between",
    color: "#64748b",
    fontSize: 13,
  },
  statValue: { fontSize: 28, fontWeight: 700, marginTop: 8 },
  formCard: {
    background: "#fff",
    borderRadius: 12,
    padding: 18,
    border: "1px solid #e2e8f0",
  },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: 10,
  },
  input: {
    padding: "10px 12px",
    borderRadius: 8,
    border: "1px solid #cbd5e1",
    fontSize: 14,
  },
  tableCard: {
    background: "#fff",
    borderRadius: 12,
    padding: 18,
    border: "1px solid #e2e8f0",
  },
  toolbar: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 16,
  },
  searchBox: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    border: "1px solid #cbd5e1",
    borderRadius: 8,
    padding: "8px 12px",
    minWidth: 260,
  },
  searchInput: { border: "none", outline: "none", width: "100%", fontSize: 14 },
  filters: { display: "flex", gap: 8, flexWrap: "wrap" },
  filterBtn: {
    padding: "7px 12px",
    borderRadius: 8,
    border: "1px solid #cbd5e1",
    background: "#fff",
    cursor: "pointer",
    fontSize: 13,
  },
  filterActive: {
    background: "#0f172a",
    color: "#fff",
    borderColor: "#0f172a",
  },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 14 },
  th: {
    textAlign: "left",
    padding: "10px 12px",
    borderBottom: "1px solid #e2e8f0",
    color: "#475569",
    fontWeight: 600,
  },
  td: { padding: "12px", borderBottom: "1px solid #f1f5f9" },
  inlineIcon: { display: "inline-flex", alignItems: "center", gap: 6 },
  statusBadge: (status) => {
    const palette = {
      Available: { bg: "#dcfce7", fg: "#166534" },
      Pending: { bg: "#fef3c7", fg: "#92400e" },
      Sold: { bg: "#dbeafe", fg: "#1e40af" },
    }[status] || { bg: "#e2e8f0", fg: "#334155" };
    return {
      background: palette.bg,
      color: palette.fg,
      border: "none",
      borderRadius: 999,
      padding: "5px 12px",
      fontWeight: 600,
      fontSize: 12,
      cursor: "pointer",
    };
  },
};