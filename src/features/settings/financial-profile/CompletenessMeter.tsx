// src/features/settings/financial-profile/CompletenessMeter.tsx

import { motion } from 'framer-motion'

interface CompletenessMeterProps {
  percent: 0 | 40 | 70 | 100
  label?: string
}

export function CompletenessMeter({ percent, label }: CompletenessMeterProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-navy/50">{label ?? 'Profile completeness'}</p>
        <p className="text-xs font-semibold text-teal">{percent}%</p>
      </div>
      <div className="h-2 bg-slate-border rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-teal"
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        />
      </div>
    </div>
  )
}
