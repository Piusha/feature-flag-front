"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ReportFormV1 } from "@/components/reports/ReportFormV1";
import { ReportFormV2 } from "@/components/reports/ReportFormV2";
import { FeatureUnavailableNotice } from "@/components/ui/FeatureUnavailableNotice";
import { useAlert } from "@/components/ui/AlertProvider";
import { useFeatureFlags } from "@/hooks/useFeatureFlags";
import { updateReport } from "@/lib/api/reports";
import { handleFeatureDisabled } from "@/lib/feature-flags/handleFeatureDisabled";
import { CarDamageReport, ReportUpdateInput } from "@/types/reports";
import styles from "./reports.module.css";

type EditReportFormPageProps = {
  report: CarDamageReport;
};

export function EditReportFormPage({ report }: EditReportFormPageProps) {
  const router = useRouter();
  const { flags, isLoading, refreshFlags } = useFeatureFlags();
  const { pushAlert } = useAlert();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (payload: ReportUpdateInput) => {
    setIsSubmitting(true);
    try {
      await updateReport(report.id, payload);
      pushAlert("Report updated successfully.", "success");
      router.push(`/reports/${report.id}`);
    } catch (error) {
      const handled = await handleFeatureDisabled({
        error,
        featureName: "Report editing",
        onRefreshFlags: refreshFlags,
        onNotify: (message) => pushAlert(message, "error"),
      });

      if (!handled) {
        pushAlert(error instanceof Error ? error.message : "Failed to update report.", "error");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return <p>Loading feature flags...</p>;
  }

  if (!flags.allow_report_editing) {
    return (
      <FeatureUnavailableNotice
        title="Editing unavailable"
        message="Editing is currently disabled by feature flag. Please return to report detail."
      />
    );
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>Edit report {report.vehicle_registration}</h1>
      </header>
      {flags.enable_damage_report_v2_form ? (
        <ReportFormV2
          defaultValues={report}
          submitLabel="Save changes (V2)"
          isSubmitting={isSubmitting}
          onSubmit={handleSubmit}
        />
      ) : (
        <ReportFormV1
          defaultValues={report}
          submitLabel="Save changes (V1)"
          isSubmitting={isSubmitting}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
}
