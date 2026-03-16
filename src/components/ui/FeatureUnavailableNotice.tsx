import styles from "./notice.module.css";

type FeatureUnavailableNoticeProps = {
  title?: string;
  message: string;
};

export function FeatureUnavailableNotice({
  title = "Feature unavailable",
  message,
}: FeatureUnavailableNoticeProps) {
  return (
    <div className={styles.notice}>
      <strong>{title}</strong>
      <p>{message}</p>
    </div>
  );
}
