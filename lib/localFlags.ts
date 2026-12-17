// Small per-device flags in localStorage. Same rules as lib/onboarding.ts:
// every access is guarded, so blocked storage never crashes. A failed read
// returns the quiet default (banner hidden, treated as a new user).

const RETURN_BANNER_KEY = "return_banner_dismissed";
const SIGNED_IN_BEFORE_KEY = "signed_in_before";

function read(key: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(key) === "true";
  } catch {
    return false;
  }
}

function write(key: string): void {
  try {
    localStorage.setItem(key, "true");
  } catch {
    // Storage blocked - callers keep their in-memory state for this session
  }
}

/** True once the "save your progress" banner has been dismissed on this device. */
export function isReturnBannerDismissed(): boolean {
  return read(RETURN_BANNER_KEY);
}

export function markReturnBannerDismissed(): void {
  write(RETURN_BANNER_KEY);
}

/** True if anyone has completed a sign-in on this device before. */
export function hasSignedInBefore(): boolean {
  return read(SIGNED_IN_BEFORE_KEY);
}

export function markSignedIn(): void {
  write(SIGNED_IN_BEFORE_KEY);
}
