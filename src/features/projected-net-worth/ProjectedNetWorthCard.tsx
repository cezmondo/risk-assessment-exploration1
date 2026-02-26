/**
 * Home module: Net worth card.
 * - Default: toggle + current net worth hero + history chart
 * - Projected: projected amount as hero (same size) + sparkline + Goals & Milestones top-right
 */
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useNetWorthStore } from '../../store/netWorthStore'
import { SparklineChart } from './SparklineChart'
import { NetWorthHistoryChart } from './NetWorthHistoryChart'
import { motion, AnimatePresence } from 'framer-motion'

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

type NetWorthView = 'total' | 'm1'

export function ProjectedNetWorthCard() {
  const navigate = useNavigate()
  const { currentNetWorth, projectedAtLongevity } = useNetWorthStore()
  const [view, setView] = useState<NetWorthView>('total')
  const [showProjected, setShowProjected] = useState(false)

  const projected = projectedAtLongevity()
  const m1NetWorth = 489200
  const displayValue = view === 'total' ? currentNetWorth : m1NetWorth

  return (
    <div className="bg-white border border-slate-border rounded-2xl p-7">

      {/* ── Header row: toggle (default) or label (projected) + Goals & Milestones ── */}
      <div className="flex items-center justify-between mb-5">
        <AnimatePresence mode="wait" initial={false}>
          {!showProjected ? (
            <motion.div
              key="toggle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="flex rounded-xl border border-slate-border overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setView('total')}
                className="px-4 py-2 text-xs font-semibold transition-colors"
                style={{
                  backgroundColor: view === 'total' ? '#0d1f3c' : 'transparent',
                  color: view === 'total' ? 'white' : '#0d1f3c80',
                }}
              >
                Total Net Worth
              </button>
              <button
                type="button"
                onClick={() => setView('m1')}
                className="px-4 py-2 text-xs font-semibold transition-colors border-l border-slate-border"
                style={{
                  backgroundColor: view === 'm1' ? '#0d1f3c' : 'transparent',
                  color: view === 'm1' ? 'white' : '#0d1f3c80',
                }}
              >
                Total M1 Net Worth
              </button>
            </motion.div>
          ) : (
            <motion.p
              key="projected-label"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="text-xs font-semibold text-navy/40 uppercase tracking-wider"
            >
              Projected Net Worth at 95
            </motion.p>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showProjected && (
            <motion.button
              type="button"
              onClick={() => navigate('/projected-net-worth')}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.15 }}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white flex-shrink-0"
              style={{ backgroundColor: '#0d1f3c' }}
            >
              Goals &amp; Milestones →
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* ── Hero number — current NW (default) or projected (projected mode) ── */}
      <div className="mb-5">
        <AnimatePresence mode="wait" initial={false}>
          {!showProjected ? (
            <motion.div
              key="hero-current"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <p className="text-5xl font-bold text-navy tracking-tight leading-none">
                {formatCurrency(displayValue)}
              </p>
              <p className="text-sm text-navy/40 mt-2">
                {view === 'total' ? 'Total across all accounts' : 'Across M1 managed accounts'}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="hero-projected"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <p className="text-5xl font-bold text-teal tracking-tight leading-none">
                {formatCurrency(projected)}
              </p>
              <p className="text-xs text-navy/40 mt-2">
                Projection to age 95 · 6% annual return · based on current contributions
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Chart slot ── */}
      <AnimatePresence mode="wait" initial={false}>
        {!showProjected ? (
          <motion.div
            key="history"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <NetWorthHistoryChart view={view} />
          </motion.div>
        ) : (
          <motion.div
            key="projected"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="h-36"
          >
            <SparklineChart />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── CTA slot ── */}
      <div className="mt-5 flex items-start">
        <AnimatePresence mode="wait" initial={false}>
          {!showProjected ? (
            <motion.button
              key="cta-show"
              type="button"
              onClick={() => setShowProjected(true)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="px-4 py-2 rounded-lg font-semibold text-xs transition-colors border"
              style={{ borderColor: '#00b09b', color: '#00b09b' }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#00b09b12')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              Show Projected Net Worth →
            </motion.button>
          ) : (
            <motion.button
              key="cta-back"
              type="button"
              onClick={() => setShowProjected(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="px-3 py-1.5 rounded-lg font-medium text-xs transition-colors border border-slate-border text-navy/50 hover:text-navy hover:border-navy/30"
            >
              ← Show Total Net Worth
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
