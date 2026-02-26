import { create } from 'zustand'

type BottomSheetType = 'refine' | 'update' | 'retake' | null

interface UIStore {
  activeBottomSheet: BottomSheetType
  revealScreenVisible: boolean
  toastMessage: string | null
  intelligencePanelOpen: boolean

  openSheet: (sheet: Exclude<BottomSheetType, null>) => void
  closeSheet: () => void
  showToast: (message: string) => void
  clearToast: () => void
  openIntelligencePanel: () => void
  closeIntelligencePanel: () => void
  toggleIntelligencePanel: () => void
}

export const useUIStore = create<UIStore>((set) => ({
  activeBottomSheet: null,
  revealScreenVisible: false,
  toastMessage: null,
  intelligencePanelOpen: false,

  openSheet: (sheet) => set({ activeBottomSheet: sheet }),
  closeSheet: () => set({ activeBottomSheet: null }),
  showToast: (message) => {
    set({ toastMessage: message })
    setTimeout(() => set({ toastMessage: null }), 3500)
  },
  clearToast: () => set({ toastMessage: null }),
  openIntelligencePanel: () => set({ intelligencePanelOpen: true }),
  closeIntelligencePanel: () => set({ intelligencePanelOpen: false }),
  toggleIntelligencePanel: () => set((s) => ({ intelligencePanelOpen: !s.intelligencePanelOpen })),
}))
