import Link from "next/link";
import { CarDamageReport } from "@/types/reports";
import styles from "./reports.module.css";

type ReportCardProps = {
  report: CarDamageReport;
};

export function ReportCard({ report }: ReportCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.cardHeader}>
        <h3>{report.claim_number}</h3>
        <span className={styles.status}>{report.status}</span>
      </div>
      <p>
        {report.vehicle_year} {report.vehicle_make} {report.vehicle_model}
      </p>
      <p>Incident date: {new Date(report.incident_date).toLocaleDateString()}</p>
      <p>Severity: {report.severity}</p>
      <div className={styles.cardActions}>
        <Link href={`/reports/${report.id}`}>View report</Link>
      </div>
    </article>
  );
}
