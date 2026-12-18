import { describe, it, expect, vi } from "vitest";
import { renderHook, act, waitFor } from "@testing-library/react";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), refresh: vi.fn() }),
}));
vi.mock("@/lib/supabase", () => ({ createClient: () => ({ auth: {} }) }));

let resolveVerify: (premium: boolean) => void = () => {};
vi.mock("@/lib/mutations/verifyPremium", () => ({
  default: () =>
    new Promise<boolean>((resolve) => {
      resolveVerify = resolve;
    }),
}));

import { useAuth } from "@/hooks/useAuth";
import { useAppStore } from "@/stores/appStore";

describe("confirmPurchase", () => {
  // Back from checkout, the profile read finishes (not premium yet) and clears
  // authLoading about a second before Paddle confirms. Without the hold, the
  // buyer saw the free tier for that second.
  it("keeps isLoading true until the post-checkout verify answers", async () => {
    useAppStore.setState({ authLoading: false, premiumVerifying: false });
    const { result } = renderHook(() => useAuth());
    expect(result.current.isLoading).toBe(false);

    let done: Promise<void> = Promise.resolve();
    act(() => {
      done = result.current.confirmPurchase();
    });
    expect(result.current.isLoading).toBe(true);

    await act(async () => {
      resolveVerify(true);
      await done;
    });
    await waitFor(() => expect(result.current.isLoading).toBe(false));
  });
});
