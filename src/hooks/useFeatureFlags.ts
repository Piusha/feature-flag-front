import { useFeatureFlagsContext } from "@/components/feature-flags/FeatureFlagProvider";
import { FeatureFlagMap } from "@/types/feature-flags";

export function useFeatureFlags() {
  const context = useFeatureFlagsContext();

  const isEnabled = (flagName: keyof FeatureFlagMap) => context.flags[flagName];

  return {
    ...context,
    isEnabled,
  };
}
