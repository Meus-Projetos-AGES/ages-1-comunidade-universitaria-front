export interface IEvent {
    id: number
    title: string
    description: string
    date: string
    hour: string
    address: string
    spot: string
    photoURL: string
    creatorId: number
    users: string[]
    price?: number
    tags: string[]
}
