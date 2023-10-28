import { ITags } from '../../shared/ITags'
import Api from '../api'

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL
const tagsUrl = `${BASE_URL}/tag`

export async function getAllTags() {
  const response = await Api.get<ITags[]>(tagsUrl)
  return response.data
}
