export interface Feedback {
  id: string
  name: string
  message: string
  createdAt: number
}

export interface CreateFeedbackDto {
  name: string
  message: string
}
