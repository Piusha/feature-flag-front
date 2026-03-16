import { ApiError } from "@/types/api";

export class ApiClientError extends Error {
  public readonly apiError: ApiError;

  constructor(apiError: ApiError) {
    super(apiError.message);
    this.name = "ApiClientError";
    this.apiError = apiError;
  }
}

const DEFAULT_BASE_URL = "http://localhost:8000";

function getApiBaseUrl(): string {
  if (typeof window === "undefined") {
    return process.env.API_BASE_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL ?? DEFAULT_BASE_URL;
  }

  return process.env.NEXT_PUBLIC_API_BASE_URL ?? DEFAULT_BASE_URL;
}

function buildUrl(path: string): string {
  const baseUrl = getApiBaseUrl().replace(/\/+$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${baseUrl}${normalizedPath}`;
}

export async function apiFetch<T>(
  path: string,
  init?: RequestInit & { skipJson?: boolean },
): Promise<T> {
  const isFormDataBody = init?.body instanceof FormData;
  const response = await fetch(buildUrl(path), {
    ...init,
    headers: isFormDataBody
      ? init?.headers
      : {
          "Content-Type": "application/json",
          ...(init?.headers ?? {}),
        },
    cache: "no-store",
  });

  if (!response.ok) {
    let body: Record<string, unknown> | null = null;
    try {
      body = (await response.json()) as Record<string, unknown>;
    } catch {
      body = null;
    }

    const error: ApiError = {
      status: response.status,
      code: String(body?.code ?? "UNKNOWN_ERROR"),
      message: String(body?.message ?? "Request failed."),
      details: body?.details,
    };

    throw new ApiClientError(error);
  }

  if (init?.skipJson || response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}
