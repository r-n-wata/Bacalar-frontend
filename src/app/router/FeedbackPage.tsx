import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Seo } from '../seo/Seo'
import { useAppLanguage } from '../i18n/useAppLanguage'
import { Button } from '../../components/atoms/Button'
import { ContentPanel } from '../../components/atoms/ContentPanel'
import { TextInput } from '../../components/atoms/TextInput'
import { PageIntro } from '../../components/molecules/PageIntro'
import { sendFeedback } from './feedbackApi'
import styles from './FeedbackPage.module.scss'

type FeedbackCategory = 'issue' | 'correction' | 'suggestion' | 'other'

export function FeedbackPage() {
  const { t } = useTranslation()
  const language = useAppLanguage()
  const [category, setCategory] = useState<FeedbackCategory>('issue')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSent, setIsSent] = useState(false)
  const [hasError, setHasError] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)
    setHasError(false)

    try {
      await sendFeedback({
        category,
        message: message.trim(),
        ...(name.trim() ? { name: name.trim() } : {}),
        ...(email.trim() ? { email: email.trim() } : {}),
        locale: language,
        website,
      })
      setIsSent(true)
    } catch {
      setHasError(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className={styles.page}>
      <Seo title={t('feedback.title')} description={t('feedback.description')} noIndex />
      <PageIntro
        eyebrow={t('feedback.eyebrow')}
        title={t('feedback.title')}
        description={t('feedback.description')}
      />
      <ContentPanel>
        {isSent ? (
          <div className={styles.success} role="status">
            <h2>{t('feedback.successTitle')}</h2>
            <p>{t('feedback.successBody')}</p>
          </div>
        ) : (
          <form className={styles.form} onSubmit={(event) => void handleSubmit(event)}>
            <label className={styles.honeypot} aria-hidden="true">
              Leave this field blank
              <input
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(event) => setWebsite(event.target.value)}
              />
            </label>

            <label className={styles.field}>
              <span>{t('feedback.category')}</span>
              <select value={category} onChange={(event) => setCategory(event.target.value as FeedbackCategory)}>
                <option value="issue">{t('feedback.categories.issue')}</option>
                <option value="correction">{t('feedback.categories.correction')}</option>
                <option value="suggestion">{t('feedback.categories.suggestion')}</option>
                <option value="other">{t('feedback.categories.other')}</option>
              </select>
            </label>

            <label className={styles.field}>
              <span>{t('feedback.name')}</span>
              <TextInput value={name} maxLength={100} onChange={(event) => setName(event.target.value)} />
            </label>

            <label className={styles.field}>
              <span>{t('feedback.email')}</span>
              <TextInput type="email" value={email} maxLength={254} onChange={(event) => setEmail(event.target.value)} />
            </label>

            <label className={styles.field}>
              <span>{t('feedback.message')}</span>
              <textarea
                required
                minLength={10}
                maxLength={2000}
                rows={7}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                aria-describedby="feedback-message-hint"
              />
              <span className={styles.hint} id="feedback-message-hint">{t('feedback.messageHint')}</span>
            </label>

            {hasError ? <p className={styles.error} role="alert">{t('feedback.error')}</p> : null}

            <p className={styles.privacyLink}><Link to="/privacy">{t('feedback.privacy')}</Link></p>
            <Button type="submit" variant="accent" disabled={isSubmitting}>
              {isSubmitting ? t('feedback.sending') : t('feedback.send')}
            </Button>
          </form>
        )}
      </ContentPanel>
    </section>
  )
}
