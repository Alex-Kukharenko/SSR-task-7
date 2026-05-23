'use server'

import { revalidatePath } from 'next/cache'
import { createFeedback } from '@/lib/firestore/feedback'

export async function submitFeedback(formData: FormData): Promise<void> {
  const name = formData.get('name') as string
  const message = formData.get('message') as string

  if (!name?.trim() || !message?.trim()) {
    throw new Error('Name and message are required')
  }

  await createFeedback({ name: name.trim(), message: message.trim() })

  revalidatePath('/feedback')
}
