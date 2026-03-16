"use client";

import { PropsWithChildren } from "react";
import { FeatureFlagProvider } from "@/components/feature-flags/FeatureFlagProvider";
import { AlertProvider } from "@/components/ui/AlertProvider";

export function Providers({ children }: PropsWithChildren) {
  return (
    <AlertProvider>
      <FeatureFlagProvider>{children}</FeatureFlagProvider>
    </AlertProvider>
  );
}
