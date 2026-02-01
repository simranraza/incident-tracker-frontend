export type IncidentStatus = "OPEN" | "IN_PROGRESS" | "RESOLVED";
export type IncidentPriority = "LOW" | "MEDIUM" | "HIGH";

export interface Incident {
  id: string;
  title: string;
  description: string;
  priority: IncidentPriority;
  status: IncidentStatus;
  createdAt: string; // ISO string, e.g. new Date().toISOString()
}