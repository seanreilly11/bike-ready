import { create } from 'zustand'
import { markOnboardingDone, setRiderProfile, setRidingTimeline } from '@/lib/onboarding'
import { markReturnBannerDismissed } from '@/lib/localFlags'
import type { ModuleId, RiderProfile, RidingTimeline } from '@/types'

export type AuthModalReason = 'save_progress' | 'upgrade'

interface UIState {
  showGate: boolean
  gateModuleId: ModuleId | null
  showAuth: boolean
  authReason: AuthModalReason | null
  newBadgeId: string | null
  showUpgradeToast: boolean
  onboardingDone: boolean
  // Session-only mirrors of the onboarding choices. Nothing rehydrates these
  // on load - for a durable read (e.g. a returning user) use getRiderProfile /
  // getRidingTimeline from lib/onboarding, the same way the gate reads
  // isOnboardingDone.
  riderProfile: RiderProfile | null
  ridingTimeline: RidingTimeline | null
  showReturnBanner: boolean
  checkoutError: string | null
  // True from the unlock click until Paddle's overlay reports it has loaded,
  // so the wait for the server action + iframe has visible feedback.
  checkoutPending: boolean

  openGate: (moduleId?: ModuleId) => void
  closeGate: () => void
  openAuth: (reason: AuthModalReason) => void
  closeAuth: () => void
  showBadge: (badgeId: string) => void
  clearBadge: () => void
  setUpgradeToast: (show: boolean) => void
  completeOnboarding: (choices?: { profile: RiderProfile; timeline: RidingTimeline }) => void
  dismissReturnBanner: () => void
  setCheckoutError: (message: string | null) => void
  setCheckoutPending: (pending: boolean) => void
}

export const useUIStore = create<UIState>()((set) => ({
  showGate: false,
  gateModuleId: null,
  showAuth: false,
  authReason: null,
  newBadgeId: null,
  showUpgradeToast: false,
  onboardingDone: false,
  riderProfile: null,
  ridingTimeline: null,
  showReturnBanner: true,
  checkoutError: null,
  checkoutPending: false,

  openGate: (moduleId) => set({ showGate: true, gateModuleId: moduleId ?? null }),
  closeGate: () => set({ showGate: false, gateModuleId: null }),
  openAuth: (reason) => set({ showAuth: true, authReason: reason }),
  closeAuth: () => set({ showAuth: false }),
  showBadge: (badgeId) => set({ newBadgeId: badgeId }),
  clearBadge: () => set({ newBadgeId: null }),
  setUpgradeToast: (show) => set({ showUpgradeToast: show }),
  completeOnboarding: (choices) => {
    markOnboardingDone()
    if (choices) {
      setRiderProfile(choices.profile)
      setRidingTimeline(choices.timeline)
      set({
        onboardingDone: true,
        riderProfile: choices.profile,
        ridingTimeline: choices.timeline,
      })
    } else {
      set({ onboardingDone: true })
    }
  },
  dismissReturnBanner: () => {
    markReturnBannerDismissed()
    set({ showReturnBanner: false })
  },
  setCheckoutError: (message) => set({ checkoutError: message }),
  setCheckoutPending: (pending) => set({ checkoutPending: pending }),
}))
