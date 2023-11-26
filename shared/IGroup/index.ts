import { ITag } from '../ITag'

export interface IGroupUser {
  userId: number
  fullName: string
  email: string
  dateOfBirth: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface IGroup {
  id: number
  name: string
  description: string
  photoUrl: string
  type?: string
  community?: string
  creatorId?: number
  participants?: number
  tags?: ITag[]
}
