interface FetchOptions extends RequestInit {
  retries?: number;
  retryDelay?: number;
  onRetry?: (attempt: number, error: Error) => void;
}

const DEFAULT_RETRIES = 3;
const DEFAULT_RETRY_DELAY = 3000; // 3 seconds

export async function fetchWithRetry(
  url: string,
  options: FetchOptions = {}
): Promise<Response> {
  const {
    retries = DEFAULT_RETRIES,
    retryDelay = DEFAULT_RETRY_DELAY,
    onRetry,
    ...fetchOptions
  } = options;

  let lastError: Error | null = null;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url, fetchOptions);

      if (!response.ok && response.status >= 500) {
        throw new Error(`Server error: ${response.status}`);
      }

      return response;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));

      if (attempt < retries) {
        console.warn(
          `[API] Request failed (attempt ${attempt + 1}/${retries + 1}):`,
          lastError.message
        );

        onRetry?.(attempt + 1, lastError);

        // Wait before retrying
        await new Promise((resolve) => setTimeout(resolve, retryDelay));
      }
    }
  }

  throw lastError || new Error("Unknown error");
}

export async function apiPost(
  url: string,
  body: any,
  options?: FetchOptions
): Promise<any> {
  const response = await fetchWithRetry(url, {
    ...options,
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    body: JSON.stringify(body),
  });

  return response.json();
}

export async function apiGet(url: string, options?: FetchOptions): Promise<any> {
  const response = await fetchWithRetry(url, {
    ...options,
    method: "GET",
  });

  return response.json();
}

export async function apiPut(
  url: string,
  body: any,
  options?: FetchOptions
): Promise<any> {
  const response = await fetchWithRetry(url, {
    ...options,
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    body: JSON.stringify(body),
  });

  return response.json();
}

export async function apiDelete(url: string, options?: FetchOptions): Promise<any> {
  const response = await fetchWithRetry(url, {
    ...options,
    method: "DELETE",
  });

  return response.json();
}

// Local storage management for offline data
const OFFLINE_QUEUE_KEY = "offline_queue";

export interface OfflineRequest {
  id: string;
  url: string;
  method: string;
  body?: any;
  timestamp: number;
  retryCount: number;
}

export function saveOfflineRequest(
  url: string,
  method: string,
  body?: any
): OfflineRequest {
  const request: OfflineRequest = {
    id: `${Date.now()}_${Math.random()}`,
    url,
    method,
    body,
    timestamp: Date.now(),
    retryCount: 0,
  };

  const queue: OfflineRequest[] = JSON.parse(
    localStorage.getItem(OFFLINE_QUEUE_KEY) || "[]"
  );
  queue.push(request);
  localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(queue));

  return request;
}

export async function syncOfflineRequests() {
  const queue: OfflineRequest[] = JSON.parse(
    localStorage.getItem(OFFLINE_QUEUE_KEY) || "[]"
  );

  if (queue.length === 0) return { synced: 0, failed: 0 };

  let synced = 0;
  let failed = 0;

  for (const request of queue) {
    try {
      if (request.method === "POST") {
        await apiPost(request.url, request.body);
      } else if (request.method === "PUT") {
        await apiPut(request.url, request.body);
      }
      synced++;
    } catch (error) {
      console.error(`Failed to sync request ${request.id}:`, error);
      failed++;
    }
  }

  if (synced > 0) {
    const remaining = queue.filter((_, index) => index >= synced);
    localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(remaining));
  }

  return { synced, failed };
}

export function listenForOnlineStatusChange(
  onOnline: () => void,
  onOffline: () => void
) {
  const handleOnline = () => {
    console.log("[Network] Online detected");
    onOnline();
  };

  const handleOffline = () => {
    console.log("[Network] Offline detected");
    onOffline();
  };

  window.addEventListener("online", handleOnline);
  window.addEventListener("offline", handleOffline);

  return () => {
    window.removeEventListener("online", handleOnline);
    window.removeEventListener("offline", handleOffline);
  };
}
