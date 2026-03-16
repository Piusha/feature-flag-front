"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ReportFormV1 } from "@/components/reports/ReportFormV1";
import { ReportFormV2 } from "@/components/reports/ReportFormV2";
import { useAlert } from "@/components/ui/AlertProvider";
import { useFeatureFlags } from "@/hooks/useFeatureFlags";
import { createReport } from "@/lib/api/reports";
import { ReportCreateInputV1, ReportCreateInputV2 } from "@/types/reports";
import styles from "./reports.module.css";

export function NewReportFormPage() {
  const router = useRouter();
  const { flags, isLoading } = useFeatureFlags();
  const { pushAlert } = useAlert();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (payload: ReportCreateInputV1 | ReportCreateInputV2) => {
    setIsSubmitting(true);
    try {
      const created = await createReport(payload);
      pushAlert("Report created successfully.", "success");
      router.push(`/reports/${created.id}`);
    } catch (error) {
      pushAlert(error instanceof Error ? error.message : "Failed to create report.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>Create report</h1>
        <p>Form version controlled by `enable_damage_report_v2_form` feature flag.</p>
      </header>
      {isLoading ? (
        <p>Loading feature flags...</p>
      ) : flags.enable_damage_report_v2_form ? (
        <ReportFormV2 submitLabel="Create report (V2)" isSubmitting={isSubmitting} onSubmit={handleSubmit} />
      ) : (
        <ReportFormV1 submitLabel="Create report (V1)" isSubmitting={isSubmitting} onSubmit={handleSubmit} />
      )}
    </div>
  );
}
