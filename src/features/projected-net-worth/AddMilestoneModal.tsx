/**
 * Add Milestone: Step 1 category → Step 2 type → Step 3 details. Plan §12.2.2
 */
import { useState } from 'react'
import { useProjectionStore } from '../../store/projectionStore'
import type { Milestone, MilestoneCategory, FinancialGoalType, LifeEventType } from './types'
import {
  FINANCIAL_GOAL_TEMPLATES,
  LIFE_EVENT_TEMPLATES,
  getTemplate,
  type MilestoneTemplate,
} from './milestoneTemplates'

interface Props {
  isOpen: boolean
  onClose: () => void
}

export function AddMilestoneModal({ isOpen, onClose }: Props) {
  const { getActiveScenario, addMilestone } = useProjectionStore()
  const scenario = getActiveScenario()

  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [category, setCategory] = useState<MilestoneCategory | null>(null)
  const [templateId, setTemplateId] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [targetAge, setTargetAge] = useState(45)
  const [oneTimeCost, setOneTimeCost] = useState<number | ''>('')
  const [recurringCost, setRecurringCost] = useState<number | ''>('')
  const [recurringYears, setRecurringYears] = useState(5)
  const [addsAssetValue, setAddsAssetValue] = useState(false)
  const [assetValue, setAssetValue] = useState<number | ''>('')

  const reset = () => {
    setStep(1)
    setCategory(null)
    setTemplateId(null)
    setName('')
    setTargetAge(45)
    setOneTimeCost('')
    setRecurringCost('')
    setRecurringYears(5)
    setAddsAssetValue(false)
    setAssetValue('')
  }

  const handleClose = () => {
    reset()
    onClose()
  }

  const templates = category === 'financial_goal' ? FINANCIAL_GOAL_TEMPLATES : LIFE_EVENT_TEMPLATES
  const template = templateId ? getTemplate(templateId) : null

  const handleStep2Select = (t: MilestoneTemplate) => {
    setTemplateId(t.id)
    setName(t.label)
    setStep(3)
  }

  const handleSubmit = () => {
    if (!scenario || !category || !templateId) return
    const milestone: Milestone = {
      id: `m_${Date.now()}`,
      name: name.trim() || template?.label || 'Milestone',
      targetAge,
      category,
      type: templateId as FinancialGoalType | LifeEventType,
      oneTimeCost: typeof oneTimeCost === 'number' ? oneTimeCost : oneTimeCost ? Number(oneTimeCost) : undefined,
      recurringCost: typeof recurringCost === 'number' ? recurringCost : recurringCost ? Number(recurringCost) : undefined,
      recurringYears: recurringCost ? recurringYears : undefined,
      addsAssetValue: addsAssetValue || undefined,
      assetValue: addsAssetValue && (typeof assetValue === 'number' ? assetValue : assetValue ? Number(assetValue) : 0) ? (typeof assetValue === 'number' ? assetValue : Number(assetValue)) : undefined,
    }
    addMilestone(scenario.id, milestone)
    handleClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-navy/50" onClick={handleClose} />
      <div className="relative bg-white rounded-2xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6">
        <h2 className="text-lg font-semibold text-navy mb-4">
          {step === 1 && 'Add milestone'}
          {step === 2 && 'Choose type'}
          {step === 3 && 'Details'}
        </h2>

        {step === 1 && (
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => { setCategory('financial_goal'); setStep(2); }}
              className="w-full p-4 rounded-xl border-2 border-slate-border hover:border-teal text-left"
            >
              <span className="font-medium text-navy">Financial goal</span>
              <p className="text-sm text-navy/50 mt-0.5">Buy a home, pay off debt, fund education, etc.</p>
            </button>
            <button
              type="button"
              onClick={() => { setCategory('life_event'); setStep(2); }}
              className="w-full p-4 rounded-xl border-2 border-slate-border hover:border-teal text-left"
            >
              <span className="font-medium text-navy">Life event</span>
              <p className="text-sm text-navy/50 mt-0.5">Have a child, get married, start a business, etc.</p>
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-2">
            <button type="button" onClick={() => setStep(1)} className="text-sm text-teal mb-2">← Back</button>
            {templates.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => handleStep2Select(t)}
                className="w-full p-3 rounded-xl border border-slate-border hover:bg-slate-card text-left text-sm font-medium text-navy"
              >
                {t.label}
              </button>
            ))}
          </div>
        )}

        {step === 3 && template && (
          <div className="space-y-4">
            <button type="button" onClick={() => setStep(2)} className="text-sm text-teal">← Back</button>

            <div>
              <label className="block text-xs font-medium text-navy/70 mb-1">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 border border-slate-border rounded-lg text-navy"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-navy/70 mb-1">Target age</label>
              <input
                type="number"
                min={18}
                max={95}
                value={targetAge}
                onChange={(e) => setTargetAge(Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-border rounded-lg text-navy"
              />
            </div>

            {template.fields.includes('oneTimeCost') && (
              <div>
                <label className="block text-xs font-medium text-navy/70 mb-1">One-time cost ($)</label>
                <input
                  type="number"
                  min={0}
                  value={oneTimeCost}
                  onChange={(e) => setOneTimeCost(e.target.value === '' ? '' : Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-border rounded-lg text-navy"
                />
              </div>
            )}
            {template.fields.includes('recurringCost') && (
              <>
                <div>
                  <label className="block text-xs font-medium text-navy/70 mb-1">Recurring annual cost ($)</label>
                  <input
                    type="number"
                    min={0}
                    value={recurringCost}
                    onChange={(e) => setRecurringCost(e.target.value === '' ? '' : Number(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-border rounded-lg text-navy"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-navy/70 mb-1">Duration (years)</label>
                  <input
                    type="number"
                    min={1}
                    max={30}
                    value={recurringYears}
                    onChange={(e) => setRecurringYears(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-border rounded-lg text-navy"
                  />
                </div>
              </>
            )}
            {template.fields.includes('addsAsset') && (
              <>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={addsAssetValue}
                    onChange={(e) => setAddsAssetValue(e.target.checked)}
                  />
                  <span className="text-sm text-navy">Adds asset value to net worth</span>
                </label>
                {addsAssetValue && (
                  <div className="mt-2">
                    <label className="block text-xs font-medium text-navy/70 mb-1">Asset value ($)</label>
                    <input
                      type="number"
                      min={0}
                      value={assetValue}
                      onChange={(e) => setAssetValue(e.target.value === '' ? '' : Number(e.target.value))}
                      className="w-full px-3 py-2 border border-slate-border rounded-lg text-navy"
                    />
                  </div>
                )}
              </>
            )}

            <div className="flex gap-2 pt-4">
              <button type="button" onClick={handleClose} className="px-4 py-2 rounded-xl border border-slate-border text-navy text-sm">Cancel</button>
              <button type="button" onClick={handleSubmit} className="px-4 py-2 rounded-xl bg-teal text-white text-sm font-semibold">Add milestone</button>
            </div>
          </div>
        )}

        {step !== 3 && (
          <button type="button" onClick={handleClose} className="mt-4 text-sm text-navy/50">Cancel</button>
        )}
      </div>
    </div>
  )
}
