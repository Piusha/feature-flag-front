"use client";

import { useState } from "react";
import { uploadReportPhoto } from "@/lib/api/reports";
import { handleFeatureDisabled } from "@/lib/feature-flags/handleFeatureDisabled";
import { useFeatureFlags } from "@/hooks/useFeatureFlags";
import { ReportPhoto } from "@/types/reports";
import { FeatureUnavailableNotice } from "@/components/ui/FeatureUnavailableNotice";
import { useAlert } from "@/components/ui/AlertProvider";
import styles from "./reports.module.css";

type DamagePhotosSectionProps = {
  reportId: string;
  initialPhotos: ReportPhoto[];
};

export function DamagePhotosSection({ reportId, initialPhotos }: DamagePhotosSectionProps) {
  const [photos, setPhotos] = useState(initialPhotos);
  const [isUploading, setIsUploading] = useState(false);
  const { flags, refreshFlags } = useFeatureFlags();
  const { pushAlert } = useAlert();

  if (!flags.show_damage_photos_section) {
    return null;
  }

  const onUploadPhoto = async (file: File) => {
    setIsUploading(true);

    try {
      const uploadedPhoto = await uploadReportPhoto(reportId, file);
      setPhotos((current) => [uploadedPhoto, ...current]);
      pushAlert("Photo uploaded successfully.", "success");
    } catch (error) {
      const handled = await handleFeatureDisabled({
        error,
        featureName: "Photo upload",
        onRefreshFlags: refreshFlags,
        onNotify: (message) => pushAlert(message, "error"),
      });

      if (!handled) {
        pushAlert(error instanceof Error ? error.message : "Photo upload failed.", "error");
      }
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2>Damage photos</h2>
      </div>
      {!flags.allow_photo_upload ? (
        <FeatureUnavailableNotice
          title="Upload disabled"
          message="Photo uploads are currently disabled by feature flags."
        />
      ) : (
        <label className={styles.uploadLabel}>
          Upload photo
          <input
            type="file"
            accept="image/*"
            disabled={isUploading}
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (!file) {
                return;
              }

              void onUploadPhoto(file);
              event.target.value = "";
            }}
          />
        </label>
      )}
      {photos.length === 0 ? (
        <p className={styles.emptyText}>No photos uploaded yet.</p>
      ) : (
        <ul className={styles.photoList}>
          {photos.map((photo) => (
            <li key={photo.id}>
              <a href={photo.url} target="_blank" rel="noreferrer">
                {photo.file_name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
