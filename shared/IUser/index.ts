import { IEvent } from '../IEvent'
import { IGroup } from '../IGroup'

export interface IUser {
  userId: number
  firstName: string
  lastName: string
  email: string
  userName: string
  description?: string
  isActive: boolean
  photoURL?: string
  events: IEvent[]
  tags: string[]
  groups: IGroup[]
  communities: string[]
}

export interface TokenType extends IUser {
  exp: number
  iat: number
}
