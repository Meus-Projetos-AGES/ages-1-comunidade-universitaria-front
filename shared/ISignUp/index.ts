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
  fullName: string
  email: string
  isActive: boolean
  events: IEvent[]
  tags: string[]
  groups: IGroup[]
  communities: string[]
}

export interface TokenType extends IUser {
  exp: number
  iat: number
}
