"use client";

import { PropsWithChildren } from "react";
import { useFeatureFlags } from "@/hooks/useFeatureFlags";
import { FeatureFlagMap } from "@/types/feature-flags";

type FeatureGateProps = PropsWithChildren<{
  flag: keyof FeatureFlagMap;
  fallback?: React.ReactNode;
}>;

export function FeatureGate({ flag, fallback = null, children }: FeatureGateProps) {
  const { isEnabled } = useFeatureFlags();
  if (!isEnabled(flag)) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
