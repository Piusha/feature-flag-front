"use client";

import Link from "next/link";
import { DamagePhotosSection } from "@/components/reports/DamagePhotosSection";
import { RepairEstimatePanel } from "@/components/reports/RepairEstimatePanel";
import { ReportHistoryTimeline } from "@/components/reports/ReportHistoryTimeline";
import { FeatureGate } from "@/components/feature-flags/FeatureGate";
import { FeatureUnavailableNotice } from "@/components/ui/FeatureUnavailableNotice";
import { useFeatureFlags } from "@/hooks/useFeatureFlags";
import { CarDamageReport, ReportHistoryEntry } from "@/types/reports";
import styles from "./reports.module.css";

type ReportDetailViewProps = {
  report: CarDamageReport;
  historyEntries: ReportHistoryEntry[];
};

export function ReportDetailView({ report, historyEntries }: ReportDetailViewProps) {
  const { flags, isLoading, error } = useFeatureFlags();

  if (isLoading) {
    return <p>Loading feature flags...</p>;
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>Report {report.claim_number}</h1>
        <p>
          {report.vehicle_year} {report.vehicle_make} {report.vehicle_model}
        </p>
        <p>Status: {report.status}</p>
        {flags.allow_report_editing ? (
          <Link className={styles.primaryLink} href={`/reports/${report.id}/edit`}>
            Edit report
          </Link>
        ) : (
          <FeatureUnavailableNotice message="Editing is currently disabled for this environment." />
        )}
        {error ? <p className={styles.inlineError}>Flag fetch warning: {error}</p> : null}
      </header>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2>Incident details</h2>
        </div>
        <p>Date: {new Date(report.incident_date).toLocaleDateString()}</p>
        <p>Location: {report.location}</p>
        <p>{report.description}</p>
      </section>

      <FeatureGate flag="show_damage_photos_section">
        <DamagePhotosSection reportId={report.id} initialPhotos={report.photos ?? []} />
      </FeatureGate>

      <FeatureGate flag="show_repair_estimate_panel">
        <RepairEstimatePanel report={report} />
      </FeatureGate>

      <FeatureGate flag="show_report_history_timeline">
        <ReportHistoryTimeline entries={historyEntries} />
      </FeatureGate>
    </div>
  );
}
