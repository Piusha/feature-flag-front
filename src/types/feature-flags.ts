export type FeatureFlagMap = {
  show_damage_photos_section: boolean;
  show_repair_estimate_panel: boolean;
  show_report_history_timeline: boolean;
  allow_report_editing: boolean;
  allow_photo_upload: boolean;
  enable_damage_report_v2_form: boolean;
};

export type FeatureFlagsResponse = {
  context: {
    user_id: string;
  };
  flags: FeatureFlagMap;
  evaluated_at: string;
  ttl_seconds: number;
};
