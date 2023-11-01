import Api from '../api'
import { IGroup } from '../../shared/IGroup'
import { ICreateGroup } from '../../shared/ICreateGroup'

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL
const groupUrl = `${BASE_URL}/group`

export const fetchGroups = async (): Promise<IGroup[]> => {
  const response = await Api.get<IGroup[]>(groupUrl)
  return response.data
}

export const fetchGroupsById = async (id: string): Promise<IGroup> => {
  const response = await Api.get<IGroup>(`${groupUrl}/${id}`)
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
  const response = await Api.post<IGroup>(groupUrl, group)
  return response.data
}
