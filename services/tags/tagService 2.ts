import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import { ITag } from '../../shared/ITag'
import Api from '../api'
const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL
const tagUrl = `${BASE_URL}/tag`
dayjs.extend(customParseFormat)

/**
 * Busca todas as tags cadastradas
 */
export const fetchTags = async (label?: string): Promise<ITag[]> => {
  const res = await Api.get<ITag[]>(
    `${tagUrl}${label ? `?label=${label}` : ''}`,
  )
  return res.data
}

/**
 * Busca uma tag específica por id
 * @param id Id do evento
 */
export const fetchTagById = async (tagId: number): Promise<ITag> => {
  const res = await Api.get<ITag>(`${tagUrl}/${tagId}`)
  return res.data
}
