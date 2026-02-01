import type { Incident } from "../models/Incident";

const mockIncidents: Incident[] = [
    {
    id: "INC-001",
    title: "Login fails for some users",
    description: "Users report login failure after password reset.",
    priority: "HIGH",
    status: "OPEN",
    createdAt: new Date().toISOString(),
  },
  {
    id: "INC-002",
    title: "Email notifications delayed",
    description: "Notification emails arrive 15–20 minutes late.",
    priority: "MEDIUM",
    status: "IN_PROGRESS",
    createdAt: new Date().toISOString(),
  },
  {
    id: "INC-003",
    title: "Report page loads slowly",
    description: "Monthly report takes >10s to load.",
    priority: "LOW",
    status: "RESOLVED",
    createdAt: new Date().toISOString(),
  },
];

export async function getIncidents(): Promise<Incident[]> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return mockIncidents;
}