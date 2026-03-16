import {
  ApiResponse,
  CarDamageReport,
  ReportCreateInputV1,
  ReportCreateInputV2,
  ReportHistoryEntry,
  ReportPhoto,
  ReportUpdateInput,
} from "@/types/reports";
import { apiFetch } from "./http";

export async function getReports(): Promise<CarDamageReport[]> {
  return apiFetch<ApiResponse<CarDamageReport[]>>("/api/reports").then((response) => response.data);
}

export async function getReportById(id: string): Promise<CarDamageReport> {
  return apiFetch<CarDamageReport>(`/api/reports/${id}`);
}

export async function createReport(
  payload: ReportCreateInputV1 | ReportCreateInputV2,
): Promise<CarDamageReport> {
  return apiFetch<CarDamageReport>("/api/reports", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateReport(
  id: string,
  payload: ReportUpdateInput,
): Promise<CarDamageReport> {
  return apiFetch<CarDamageReport>(`/api/reports/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export async function uploadReportPhoto(id: string, file: File): Promise<ReportPhoto> {
  const formData = new FormData();
  formData.append("photo", file);

  return apiFetch<ReportPhoto>(`/api/reports/${id}/photos`, {
    method: "POST",
    body: formData,
  });
}

export async function getReportHistory(id: string): Promise<ReportHistoryEntry[]> {
  return apiFetch<ReportHistoryEntry[]>(`/api/reports/${id}/history`);
}
