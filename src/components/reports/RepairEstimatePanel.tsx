import { CarDamageReport } from "@/types/reports";
import styles from "./reports.module.css";

type RepairEstimatePanelProps = {
  report: CarDamageReport;
};

export function RepairEstimatePanel({ report }: RepairEstimatePanelProps) {
  const estimateValue = report.estimated_repair_cost ?? 0;

  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2>Repair estimate</h2>
      </div>
      <p>Estimated cost: ${estimateValue.toLocaleString()}</p>
      <p>Severity: {report.severity}</p>
      <p className={styles.mutedText}>Panel visibility controlled by feature flag.</p>
    </section>
  );
}
