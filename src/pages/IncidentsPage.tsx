import { useEffect, useMemo, useState } from "react";
import { type Incident } from "../models/Incident";
import { getIncidents } from "../services/incidentService";
import { IncidentRow } from "../components/IncidentRow";
import type { IncidentStatus, IncidentPriority } from "../models/Incident";
import { useNavigate } from "react-router-dom";

export function IncidentsPage() {
    //Array destructuring assignment to create state variables for incidents, loading status, and error message
    const [incidents, setIncidents] = useState<Incident[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [statusFilter, setStatusFilter] = useState<string>("");
    const [priorityFilter, setPriorityFilter] = useState<string>("");
    const incidentStatus: any[] = ["ALL","OPEN", "IN_PROGRESS", "RESOLVED"] ;
    const incidentPriority: any[] = ["ALL","LOW", "MEDIUM", "HIGH"] ;

    // filter state (we'll wire these in next step)
    const [search, setSearch] = useState("");

    const navigate = useNavigate();

      useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setLoading(true);
        setError(null);

        const data = await getIncidents();
        if (!cancelled) setIncidents(data);
      } catch (e) {
        if (!cancelled) setError("Failed to load incidents.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true; // prevents setting state after unmount
    };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();


    return incidents.filter((i) => {
      let  matchesStatus = true;
      if  (!statusFilter || statusFilter === "all") {
        matchesStatus = true;
      } else if (i.status.toLowerCase() !== statusFilter) {
        matchesStatus = false;
      }

      let matchesPriority = true;
      if  (!priorityFilter || priorityFilter === "all") {
        matchesPriority = true;
      } else if (i.priority.toLowerCase() !== priorityFilter) {
        matchesPriority = false;
      }

      const matchesSearch = !q
      ? true
      : i.id.toLowerCase().includes(q) ||
        i.title.toLowerCase().includes(q) ||
        i.status.toLowerCase().includes(q) ||
        i.priority.toLowerCase().includes(q);

      return matchesStatus && matchesPriority && matchesSearch;
    });
  }, [incidents, search, statusFilter, priorityFilter]);

  function handleEdit(id: string) {
    // Later: navigate to /incidents/:id/edit
    navigate(`/incidents/${id}/edit`);
  }

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: 24 }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ margin: 0 }}>Incident Tracker</h1>
        <button type="button" onClick={() => navigate("/incidents/new")}>
          + New
        </button>
      </div>

      {/* Filters */}
      <div
  style={{
    marginTop: 16,
    padding: 12,
    border: "1px solid #e5e7eb",
    borderRadius: 8,
    display: "flex",
    gap: 12,
    alignItems: "center"
  }}
>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
        {incidentStatus.map((status) => (
                <option key={status} value={status.toLowerCase()}>
                    {status}
                </option>
            ))}
          
        </select>

        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
            {incidentPriority.map((priority) => (
                <option key={priority} value={priority.toLowerCase()}>
                    {priority}
                </option>
            ))}
         
        </select>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by ID, title, status, priority..."
          style={{ flex: 1, padding: 10, fontSize: 14 }}
        />
      </div>

      {/* Content */}
      <div style={{ marginTop: 16 }}>
        {loading && <p>Loading…</p>}
        {error && <p style={{ color: "crimson" }}>{error}</p>}

         {!loading && !error && (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left" }}>
                <th style={{ borderBottom: "1px solid #e5e7eb", padding: 10 }}>ID</th>
                <th style={{ borderBottom: "1px solid #e5e7eb", padding: 10 }}>Title</th>
                <th style={{ borderBottom: "1px solid #e5e7eb", padding: 10 }}>Priority</th>
                <th style={{ borderBottom: "1px solid #e5e7eb", padding: 10 }}>Status</th>
                <th style={{ borderBottom: "1px solid #e5e7eb", padding: 10 }}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((incident) => (
                <IncidentRow key={incident.id} incident={incident} onEdit={handleEdit} />
              ))}
            </tbody>
          </table>
        )}

        {!loading && !error && filtered.length === 0 && <p>No incidents found.</p>}
      </div>
    </div>
  );
}