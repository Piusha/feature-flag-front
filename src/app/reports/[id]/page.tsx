import { ReportDetailView } from "@/components/reports/ReportDetailView";
import { getReportById, getReportHistory } from "@/lib/api/reports";
import { CarDamageReport, ReportHistoryEntry } from "@/types/reports";
import styles from "@/components/reports/reports.module.css";

type ReportDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ReportDetailPage({ params }: ReportDetailPageProps) {
  const { id } = await params;
  let report: CarDamageReport | null = null;
  let historyEntries: ReportHistoryEntry[] = [];
  let errorMessage: string | null = null;

  try {
    [report, historyEntries] = await Promise.all([getReportById(id), getReportHistory(id)]);
  } catch (error) {
    errorMessage = error instanceof Error ? error.message : "Unexpected error while fetching report.";
  }

  if (errorMessage || !report) {
    return (
      <section className={styles.section}>
        <h2>Unable to load report</h2>
        <p>{errorMessage ?? "Report not found."}</p>
      </section>
    );
  }

  return <ReportDetailView report={report} historyEntries={historyEntries} />;
}
