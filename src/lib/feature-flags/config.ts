export function getFeatureFlagContext() {
  return {
    userId: process.env.NEXT_PUBLIC_FEATURE_FLAGS_USER_ID ?? "123",
    environment: process.env.NEXT_PUBLIC_FEATURE_FLAGS_ENVIRONMENT ?? "production",
  };
}
