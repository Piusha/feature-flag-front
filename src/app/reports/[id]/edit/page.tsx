import { EditReportFormPage } from "@/components/reports/EditReportFormPage";
import { getReportById } from "@/lib/api/reports";
import { CarDamageReport } from "@/types/reports";
import styles from "@/components/reports/reports.module.css";

type EditReportPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditReportPage({ params }: EditReportPageProps) {
  const { id } = await params;
  let report: CarDamageReport | null = null;
  let errorMessage: string | null = null;

  try {
    report = await getReportById(id);
  } catch (error) {
    errorMessage = error instanceof Error ? error.message : "Unexpected error while fetching report.";
  }

  if (errorMessage || !report) {
    return (
      <section className={styles.section}>
        <h2>Unable to load report for editing</h2>
        <p>{errorMessage ?? "Report not found."}</p>
      </section>
    );
  }

  return <EditReportFormPage report={report} />;
}
