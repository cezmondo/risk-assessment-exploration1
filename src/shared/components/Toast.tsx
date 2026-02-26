import { AnimatePresence, motion } from 'framer-motion'
import { useUIStore } from '../../store/uiStore'

export function Toast() {
  const { toastMessage } = useUIStore()

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          key="toast"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-navy text-white px-5 py-3 rounded-2xl shadow-card text-sm font-medium whitespace-nowrap"
          initial={{ opacity: 0, y: 16, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          {toastMessage}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
