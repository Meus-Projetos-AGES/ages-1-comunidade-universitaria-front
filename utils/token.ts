import jwt_decode from 'jwt-decode'
import { TokenType } from '../shared/IUser'

export const parseJwt = (token: string) => {
  try {
    return jwt_decode<TokenType>(token)
  } catch (e) {
    return null
  }
}
