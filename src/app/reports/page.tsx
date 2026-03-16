import { ReportCard } from "@/components/reports/ReportCard";
import { getReports } from "@/lib/api/reports";
import { CarDamageReport } from "@/types/reports";
import styles from "@/components/reports/reports.module.css";

export default async function ReportsPage() {
  let reports: CarDamageReport[] = [];
  let errorMessage: string | null = null;

  try {
    reports = await getReports();
  } catch (error) {
    errorMessage = error instanceof Error ? error.message : "Unexpected error while fetching reports.";
  }

  if (errorMessage) {
    return (
      <section className={styles.section}>
        <h2>Unable to load reports</h2>
        <p>{errorMessage}</p>
      </section>
    );
  }

  return (
    <div className={styles.page}>
      <section className={styles.header}>
        <h2>All reports</h2>
        <p>{reports.length} report(s) fetched from backend.</p>
      </section>
      {reports.length === 0 ? (
        <section className={styles.section}>
          <p className={styles.emptyText}>No reports available.</p>
        </section>
      ) : (
        <section className={styles.grid}>
          <div> </div>
          {reports.map((report) => (
            <ReportCard key={report.id} report={report} />
          ))}
        </section>
      )}
    </div>
  );
}
