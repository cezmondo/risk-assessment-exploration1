// src/features/add-account/AddAccountFlowContainer.tsx

import { useNavigate } from 'react-router-dom'
import { AccountTypeSelector } from './AccountTypeSelector'
import { useRiskProfileStore } from '../../store/riskProfileStore'

export function AddAccountFlowContainer() {
  const navigate = useNavigate()
  const { profile } = useRiskProfileStore()

  const handleSelect = (accountType: string) => {
    if (profile) {
      navigate(`/add-account/confirm?accountType=${accountType}`)
    } else {
      navigate(
        `/risk-profile/questionnaire?entryPoint=add-account&returnTo=/add-account/confirm&accountType=${accountType}&mode=core`
      )
    }
  }

  return (
    <AccountTypeSelector
      onSelect={handleSelect}
      onBack={() => navigate('/home')}
    />
  )
}
