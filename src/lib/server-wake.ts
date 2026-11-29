import { useEffect, useSyncExternalStore } from "react";

/**
 * The demo backend runs on a free host that sleeps after about 15 idle
 * minutes, and the first request after that waits up to a minute while it
 * boots. Without a word on screen that reads as a broken app.
 *
 * A request counts as "waiting on a wake-up" only when it is slow AND this tab
 * has not heard from the server for a while, so a slow upload to a server that
 * is already awake doesn't claim the server is starting.
 */

const SLOW_AFTER_MS = 3_500;
const AWAKE_FOR_MS = 10 * 60_000;

let lastResponseAt = 0;
let waiting = 0;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());

/** Wrap a request to the backend; resolves and rejects exactly like `request`. */
export function trackServerRequest<T>(request: Promise<T>): Promise<T> {
  if (typeof window === "undefined") return request;

  const maybeAsleep = Date.now() - lastResponseAt > AWAKE_FOR_MS;
  let counted = false;
  const timer = maybeAsleep
    ? window.setTimeout(() => {
        counted = true;
        waiting += 1;
        emit();
      }, SLOW_AFTER_MS)
    : undefined;

  return request.then(
    (value) => {
      settle();
      return value;
    },
    (error: unknown) => {
      settle(false);
      throw error;
    }
  );

  function settle(answered = true) {
    window.clearTimeout(timer);
    // Any answer, even an error status, proves the server is up.
    if (answered) lastResponseAt = Date.now();
    if (counted) {
      waiting -= 1;
      emit();
    }
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** True while a request is waiting on a server that is probably booting. */
export function useServerStarting() {
  return useSyncExternalStore(subscribe, () => waiting > 0, () => false);
}

let warmUpSent = false;

/**
 * Start the server booting while the visitor is still typing their password.
 * Untracked, so merely opening the page never shows the notice.
 */
export function useWarmUpServer() {
  useEffect(() => {
    if (warmUpSent) return;
    warmUpSent = true;
    fetch("/api/proxy/health", { cache: "no-store" })
      .then(() => {
        lastResponseAt = Date.now();
      })
      .catch(() => {
        // Nothing to do: the real request will show the notice if it waits.
      });
  }, []);
}
