import { ApiClientError } from "@/lib/api/http";

type HandleFeatureDisabledArgs = {
  error: unknown;
  featureName: string;
  onRefreshFlags: () => Promise<void>;
  onNotify: (message: string) => void;
};

export async function handleFeatureDisabled({
  error,
  featureName,
  onRefreshFlags,
  onNotify,
}: HandleFeatureDisabledArgs): Promise<boolean> {
  if (!(error instanceof ApiClientError)) {
    return false;
  }

  const isFeatureDisabledError =
    error.apiError.status === 403 && error.apiError.code === "FEATURE_DISABLED";

  if (!isFeatureDisabledError) {
    return false;
  }

  onNotify(`${featureName} is currently disabled by backend configuration. Refreshing flags...`);
  await onRefreshFlags();

  return true;
}
