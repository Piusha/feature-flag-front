"use client";

import { SubmitEvent, useState } from "react";
import { CarDamageReport, ReportCreateInputV1 } from "@/types/reports";
import styles from "./reports.module.css";

type ReportFormV1Props = {
  defaultValues?: Partial<CarDamageReport>;
  isSubmitting: boolean;
  submitLabel: string;
  onSubmit: (payload: ReportCreateInputV1) => Promise<void>;
};

export function ReportFormV1({
  defaultValues,
  isSubmitting,
  submitLabel,
  onSubmit,
}: ReportFormV1Props) {
  const [formData, setFormData] = useState<ReportCreateInputV1>({
    customer_name: defaultValues?.customer_name ?? "",
    vehicle_registration: defaultValues?.vehicle_registration ?? "",
    vehicle_model: defaultValues?.vehicle_model ?? "",
    damage_description: defaultValues?.damage_description ?? "",
    status: defaultValues?.status ?? "draft",
    incident_date: defaultValues?.incident_date?.slice(0, 10) ?? "",
    incident_location: defaultValues?.incident_location ?? "",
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
          id="customer-name"
          name="customer_name"
          onChange={(event) => setFormData((s) => ({ ...s, customer_name: event.target.value }))}
        />
      </label>
      <label>
        Vehicle registration
        <input
          required
          value={formData.vehicle_registration}
          id="vehicle-registration"
          name="vehicle_registration"
          onChange={(event) => setFormData((s) => ({ ...s, vehicle_registration: event.target.value }))}
        />
      </label>
      <label>
        Vehicle model
        <input
          required
          value={formData.vehicle_model}
          id="vehicle-model"
          name="vehicle_model"
          onChange={(event) => setFormData((s) => ({ ...s, vehicle_model: event.target.value }))}
        />
      </label>
      <label>
        Incident date
        <input
          type="date"
          required
          value={formData.incident_date}
          id="incident-date"
          name="incident_date"
          onChange={(event) => setFormData((s) => ({ ...s, incident_date: event.target.value }))}
        />
      </label>
      <label>
        Location
        <input
          required
          value={formData.incident_location}
          id="incident-location"
          name="incident_location"
          onChange={(event) => setFormData((s) => ({ ...s, incident_location: event.target.value }))}
        />
      </label>
      <label>
        Damage description
        <textarea
          required
          rows={4}
          value={formData.damage_description}
          id="damage-description"
          name="damage_description"
          onChange={(event) => setFormData((s) => ({ ...s, damage_description: event.target.value }))}
        />
      </label>
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
