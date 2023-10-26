import { IEvent } from '../IEvent'
import { IGroup } from '../IGroup'
import { ITag } from '../ITag'

export interface IUser {
  userId: number
  firstName: string
  lastName: string
  email: string
  userName: string
  communities: string[]
  description?: string
  isActive: boolean
  photoURL?: string
  events: IEvent[]
  tags: ITag[]
  groups: IGroup[]
}

export interface TokenType extends IUser {
  exp: number
  iat: number
}
