export type SignUpRequestDTO = {
    fullName: string
    email: string
    password: string
    // community: string
    dateOfBirth: string
    // events: ['string']
}

export type IUser = {
    dateOfBirth: string
    email: string
    fullName: string
    isActive: boolean
    userId: number
}

export interface TokenType extends IUser {
    exp: number
    iat: number
}
