export type ReportPhoto = {
  id: string;
  url: string;
  file_name: string;
  created_at: string;
};

export type ReportHistoryEntry = {
  id: string;
  event: string;
  description: string;
  created_at: string;
  actor_name?: string;
};

export type CarDamageReport = {
  id: string;
  customer_name: string;
  vehicle_registration: string;
  vehicle_model: string;
  damage_description: string;
  status: "draft" | "submitted" | "reviewed";
  incident_date: string;
  incident_location?: string;
  severity: "low" | "medium" | "high";
  repair_estimate_amount?: number;
  photos?: ReportPhoto[];
  created_at: string;
  updated_at: string;
};

export type ReportCreateInputV1 = {
  customer_name: string;
  vehicle_registration: string;
  vehicle_model: string;
  damage_description: string;
  status: "draft" | "submitted" | "reviewed";
  incident_date: string;
  incident_location?: string;
};

export type ReportCreateInputV2 = ReportCreateInputV1 & {
  severity: "low" | "medium" | "high";
  repair_estimate_amount?: number;
};

export type ReportUpdateInput = Partial<ReportCreateInputV2>;

export type ApiResponse<T> = {
  data: T;
  error: string | null;
};