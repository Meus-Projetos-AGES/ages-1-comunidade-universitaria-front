export interface IGroup {
    id: number
    groupName: string,
    groupDescription: string,
    groupPhotoUrl: string
    groupType: string,
    groupCommunity: string,
    creatorId: number
    groupParticipants: string[]
    groupTags: string[]
}