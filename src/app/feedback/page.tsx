import { getFeedbacks } from '@/lib/firestore/feedback'
import FeedbackForm from '@/components/feedback/FeedbackForm/FeedbackForm'
import { Feedback } from '@/models/interfaces/feedback.interfaces'

export const revalidate = 30

export default async function FeedbackPage() {
  const feedbacks: Feedback[] = await getFeedbacks()

  return (
    <main style={{ padding: '40px', maxWidth: '600px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '24px' }}>Feedback Board</h1>

      <FeedbackForm />

      <section>
        <h2 style={{ marginBottom: '16px' }}>All Feedbacks ({feedbacks.length})</h2>

        {feedbacks.length === 0 && (
          <p style={{ color: '#6b7280' }}>No feedbacks yet. Be the first!</p>
        )}

        {feedbacks.map((feedback) => (
          <div
            key={feedback.id}
            style={{
              padding: '16px',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              marginBottom: '12px',
            }}
          >
            <strong>{feedback.name}</strong>
            <p style={{ margin: '8px 0', color: '#374151' }}>{feedback.message}</p>
            <small style={{ color: '#9ca3af' }}>
              {new Date(feedback.createdAt).toLocaleString()}
            </small>
          </div>
        ))}
      </section>
    </main>
  )
}
