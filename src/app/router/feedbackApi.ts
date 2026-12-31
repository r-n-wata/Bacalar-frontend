import type { AppLanguage } from '../i18n/config'
import { postJson } from '../../services/http'

export const feedbackApiPath = '/api/feedback'

export type FeedbackPayload = {
  category: 'issue' | 'correction' | 'suggestion' | 'other'
  message: string
  name?: string
  email?: string
  locale: AppLanguage
  website: string
}

export function sendFeedback(payload: FeedbackPayload) {
  return postJson<FeedbackPayload, { accepted: true }>(
    feedbackApiPath,
    payload,
    { language: payload.locale },
  )
}
