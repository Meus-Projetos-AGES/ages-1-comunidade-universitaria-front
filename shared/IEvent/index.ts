import { ITag } from '../ITag'

export interface IEventUser {
  userId: number
  fullName: string
  email: string
  dateOfBirth: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface IEvent {
  eventId: number
  title: string
  description: string
  date: string
  address: string
  spot: string
  photoURL: string
  creatorId: number
  creatorUserName: string
  users: IEventUser[]
  price?: number
  tags: ITag[]
}

export interface IEventHome {
  eventId: number
  title: string
  date: string
  photoURL: string
  tags: ITag[]
}
