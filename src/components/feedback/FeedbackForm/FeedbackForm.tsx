import { submitFeedback } from '@/app/actions/feedback'
import styles from './FeedbackForm.module.css'

export default function FeedbackForm() {
  return (
    <form action={submitFeedback} className={styles.form}>
      <input name="name" placeholder="Your name" required className={styles.input} />
      <textarea name="message" placeholder="Your feedback" required className={styles.textarea} />
      <button type="submit" className={styles.button}>
        Send
      </button>
    </form>
  )
}
