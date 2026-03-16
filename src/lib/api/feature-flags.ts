import { getFeatureFlagContext } from "@/lib/feature-flags/config";
import { FeatureFlagsResponse } from "@/types/feature-flags";
import { apiFetch } from "./http";

type EvaluateFlagsParams = {
  userId?: string;
};

export async function evaluateFeatureFlags(
  params?: EvaluateFlagsParams,
): Promise<FeatureFlagsResponse> {
  const context = getFeatureFlagContext();
  const userId = params?.userId ?? context.userId;

  const searchParams = new URLSearchParams({
    user_id: userId,
  });

  return apiFetch<FeatureFlagsResponse>(`/api/feature-flags/evaluate?${searchParams.toString()}`);
}
