import { Navigate, Route, Routes } from "react-router-dom";
import { IncidentsPage } from "./pages/IncidentsPage";
import { NewIncidentPage } from "./pages/NewIncidentPage";
import { EditIncidentPage } from "./pages/EditIncidentPage";

export function AppRoutes() {
  return (
    <Routes>

      <Route path="/" element={<Navigate to="/incidents" replace />} />

      <Route path="/incidents" element={<IncidentsPage />} />
      <Route path="/incidents/new" element={<NewIncidentPage />} />
      <Route path="/incidents/:id/edit" element={<EditIncidentPage />} />

       {/* 404 */}
      <Route path="*" element={<div style={{ padding: 24 }}>Not found</div>} />
    </Routes>
  );
}