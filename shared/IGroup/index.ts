export interface IGroup {
    id: number
    groupName: string,
    groupDescription: string,
    groupPhotoURL: string
    groupType: string,
    groupCommunity: string,
    creatorId: number
    groupParticipants: string[]
    groupTags: string[]
}