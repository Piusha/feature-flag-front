import { ReportHistoryEntry } from "@/types/reports";
import styles from "./reports.module.css";

type ReportHistoryTimelineProps = {
  entries: ReportHistoryEntry[];
};

export function ReportHistoryTimeline({ entries }: ReportHistoryTimelineProps) {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2>Report history</h2>
      </div>
      {entries.length === 0 ? (
        <p className={styles.emptyText}>No history entries available.</p>
      ) : (
        <ol className={styles.timeline}>
          {entries.map((entry) => (
            <li key={entry.id}>
              <p>
                <strong>{entry.event}</strong> - {entry.description}
              </p>
              <small>
                {new Date(entry.created_at).toLocaleString()}
                {entry.actor_name ? ` by ${entry.actor_name}` : ""}
              </small>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
