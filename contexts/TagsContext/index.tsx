import { ReactNode, createContext, useState } from 'react'
import { useQuery } from 'react-query'
import { Queries } from '../../services/query'
import { fetchTags } from '../../services/tags/tagService'
import { ITag } from '../../shared/ITag'

interface ITagsContext {
  tags: ITag[]
  selectedTags: number[]
  setSelectedTags: (selectedTags: number[]) => void
  loading: boolean
}

export const TagsContext = createContext<ITagsContext>({
  tags: [],
  selectedTags: [],
  setSelectedTags: () => {},
  loading: false,
})

export function TagsProvider({ children }: { children: ReactNode }) {
  const { data: tags, isLoading: loading } = useQuery(
    [Queries.GET_TAGS],
    () => {
      return fetchTags()
    },
    {},
  )
  const [selectedTags, setSelectedTags] = useState<number[]>([])

  return (
    <TagsContext.Provider
      value={{ tags, loading, selectedTags, setSelectedTags }}
    >
      {children}
    </TagsContext.Provider>
  )
}
