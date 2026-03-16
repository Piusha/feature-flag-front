"use client";

import { SubmitEvent, useState } from "react";
import { CarDamageReport, ReportCreateInputV2 } from "@/types/reports";
import styles from "./reports.module.css";

type ReportFormV2Props = {
  defaultValues?: Partial<CarDamageReport>;
  isSubmitting: boolean;
  submitLabel: string;
  onSubmit: (payload: ReportCreateInputV2) => Promise<void>;
};

export function ReportFormV2({
  defaultValues,
  isSubmitting,
  submitLabel,
  onSubmit,
}: ReportFormV2Props) {
  const [formData, setFormData] = useState<ReportCreateInputV2>({
    customer_name: defaultValues?.customer_name ?? "",
    vehicle_registration: defaultValues?.vehicle_registration ?? "",
    vehicle_model: defaultValues?.vehicle_model ?? "",
    damage_description: defaultValues?.damage_description ?? "",
    status: defaultValues?.status ?? "draft",
    incident_date: defaultValues?.incident_date?.slice(0, 10) ?? "",
    incident_location: defaultValues?.incident_location ?? "",
    severity: defaultValues?.severity ?? "low",
    repair_estimate_amount: defaultValues?.repair_estimate_amount ?? undefined,
  });

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    await onSubmit(formData);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label>
        Customer name
        <input
          required
          value={formData.customer_name}
          onChange={(event) => setFormData((s) => ({ ...s, claim_number: event.target.value }))}
        />
      </label>
      <label>
        Vehicle registration
        <input
          required
          value={formData.vehicle_registration}
          onChange={(event) => setFormData((s) => ({ ...s, vehicle_registration: event.target.value }))}
        />
      </label>
      <label>
        Vehicle model
        <input
          required
          value={formData.vehicle_model}
          id="vehicle-model"
          onChange={(event) => setFormData((s) => ({ ...s, vehicle_model: event.target.value }))}
        />
      </label>
      <label>
        Incident date
        <input
          type="date"
          id="incident-date"
          required
          value={formData.incident_date}
          onChange={(event) => setFormData((s) => ({ ...s, incident_date: event.target.value }))}
        />
      </label>
      <label>
        Location
        <input
          id="incident-location"
          required
          value={formData.incident_location}
          onChange={(event) => setFormData((s) => ({ ...s, incident_location: event.target.value }))}
        />
      </label>
      <label>
        Severity
        <select
          id="severity"
          value={formData.severity}
          onChange={(event) =>
            setFormData((s) => ({
              ...s,
              severity: event.target.value as ReportCreateInputV2["severity"],
            }))
          }
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </label>
      <label>
        Estimated repair cost
        <input
          id="repair-estimate-amount"
          type="number"
          min="0"
          value={formData.repair_estimate_amount ?? ""}
          onChange={(event) =>
            setFormData((s) => ({
              ...s,
              repair_estimate_amount: event.target.value ? Number(event.target.value) : undefined,
            }))
          }
        />
      </label>
      <label>
        Damage description
        <textarea
          id="damage-description"
          required
          rows={4}
          value={formData.damage_description}
          onChange={(event) => setFormData((s) => ({ ...s, description: event.target.value }))}
        />
      </label>
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
