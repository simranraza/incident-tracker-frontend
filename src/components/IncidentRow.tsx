import type { Incident } from "../models/Incident";

type Props = {
    incident: Incident;
    onEdit: (id: string) => void;
};

export function IncidentRow({ incident, onEdit }: Readonly<Props>) {
    return (
        <tr>
            <td>{incident.id}</td>
            <td>{incident.title}</td>
            <td>{incident.priority}</td>
            <td>{incident.status}</td>
            <td>
                <button type="button" onClick={() => onEdit(incident.id)}>
                    Edit
                </button>
            </td>
        </tr>
    );
}