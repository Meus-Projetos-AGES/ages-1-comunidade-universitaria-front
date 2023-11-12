import { ICommunity } from '../../shared/ICommunity'
import Api from '../api'
const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL
const communityUrl = `${BASE_URL}/community`

export const fetchCommunities = async (): Promise<ICommunity[]> => {
  const res = await Api.get<ICommunity[]>(communityUrl)
  return res.data
}

export const fetchCommunityById = async (
  communityId: number,
): Promise<ICommunity> => {
  const res = await Api.get<ICommunity>(`${communityUrl}/${communityId}`)
  return res.data
}

export const putUserCommunities = async (
  userId: number,
  newCommunity: number,
): Promise<ICommunity> => {
  const resp = await Api.put<ICommunity>(`${communityUrl}/${userId}`, {
    newCommunity,
  })
  return resp.data
}
