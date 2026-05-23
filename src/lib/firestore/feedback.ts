import { firebaseServerDb } from '@/lib/firebase/server'
import { Feedback, CreateFeedbackDto } from '@/models/interfaces/feedback.interfaces'

const COLLECTION = 'feedback'

// CREATE
export async function createFeedback(data: CreateFeedbackDto): Promise<void> {
  await firebaseServerDb.collection(COLLECTION).add({
    ...data,
    createdAt: Date.now(),
  })
}

// READ
export async function getFeedbacks(): Promise<Feedback[]> {
  const snapshot = await firebaseServerDb.collection(COLLECTION).orderBy('createdAt', 'desc').get()

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as Omit<Feedback, 'id'>),
  }))
}
