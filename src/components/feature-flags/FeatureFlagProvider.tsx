"use client";

import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { evaluateFeatureFlags } from "@/lib/api/feature-flags";
import { DEFAULT_FEATURE_FLAGS } from "@/lib/feature-flags/constants";
import { FeatureFlagMap } from "@/types/feature-flags";

type FeatureFlagsContextValue = {
  flags: FeatureFlagMap;
  isLoading: boolean;
  error: string | null;
  evaluatedAt: string | null;
  refreshFlags: () => Promise<void>;
};

const FeatureFlagsContext = createContext<FeatureFlagsContextValue | undefined>(undefined);

export function FeatureFlagProvider({ children }: PropsWithChildren) {
  const [flags, setFlags] = useState<FeatureFlagMap>(DEFAULT_FEATURE_FLAGS);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [evaluatedAt, setEvaluatedAt] = useState<string | null>(null);

  const refreshFlags = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await evaluateFeatureFlags();
      setFlags(result.flags);
      setEvaluatedAt(result.evaluated_at);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Failed to fetch feature flags.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshFlags();
  }, [refreshFlags]);

  const value = useMemo<FeatureFlagsContextValue>(
    () => ({
      flags,
      isLoading,
      error,
      evaluatedAt,
      refreshFlags,
    }),
    [flags, isLoading, error, evaluatedAt, refreshFlags],
  );

  return <FeatureFlagsContext.Provider value={value}>{children}</FeatureFlagsContext.Provider>;
}

export function useFeatureFlagsContext() {
  const context = useContext(FeatureFlagsContext);
  if (!context) {
    throw new Error("useFeatureFlagsContext must be used inside FeatureFlagProvider.");
  }

  return context;
}
