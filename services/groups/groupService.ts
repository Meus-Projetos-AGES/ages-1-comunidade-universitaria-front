import Api from '../api'
import { IGroup } from '../../shared/IGroup'
import { ICreateGroup } from '../../shared/ICreateGroup'

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL
const groupsUrl = `${BASE_URL}/groups`

export const fetchGroups = async (): Promise<IGroup[]> => {
    const response = await Api.get<IGroup[]>(groupsUrl)
    return response.data
}

export const fetchGroupsById = async (id: string): Promise<IGroup> => {
    const response = await Api.get<IGroup>(`${groupsUrl}/${id}`)
    return response.data
}

export const postGroup = async (
    createdGroup: ICreateGroup,
): Promise<IGroup> => {
    const group: Partial<IGroup> = {
        groupName: createdGroup.groupName,
        groupDescription: createdGroup.groupDescription,
        groupCommunity: createdGroup.groupCommunity,
        groupPhotoUrl: createdGroup.groupImage,
        groupType: createdGroup.groupType,
    }
    const response = await Api.post<IGroup>(groupsUrl, group)
    return response.data
}
