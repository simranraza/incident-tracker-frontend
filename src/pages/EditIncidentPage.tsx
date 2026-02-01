import { useParams } from "react-router-dom";

export function EditIncidentPage() {
  const { id } = useParams<{ id: string }>();

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: 24 }}>
      <h1>Edit Incident</h1>
      <p>Editing: <strong>{id}</strong></p>
      <p>TODO: form goes here.</p>
    </div>
  );
}