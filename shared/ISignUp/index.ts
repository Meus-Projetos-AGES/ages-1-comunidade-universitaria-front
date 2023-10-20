import { IEvent } from '../IEvent'
import { IGroup } from '../IGroup'

export type SignUpRequestDTO = {
  fullName: string
  email: string
  password: string
  // community: string
  dateOfBirth: string
  // events: ['string']
}

export interface IUser {
  userId: number
  firstName: string
  lastName: string
  userName: string
  email: string
  isActive: boolean
  photoURL: string | null
  events: IEvent[]
  tags: string[]
  groups: IGroup[]
  communities: string[]
}

export interface TokenType extends IUser {
  exp: number
  iat: number
}
