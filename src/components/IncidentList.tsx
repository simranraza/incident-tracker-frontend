import { useEffect, useMemo, useState } from "react";
import type { Incident } from "../models/Incident";
import { getIncidents } from "../services/incidentService";
import { IncidentRow } from "../components/IncidentRow";

