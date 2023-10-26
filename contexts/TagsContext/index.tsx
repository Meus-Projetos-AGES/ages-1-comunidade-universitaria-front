import { ReactNode, createContext, useState } from 'react'
import { useQuery } from 'react-query'
import { Queries } from '../../services/query'
import { fetchTags } from '../../services/tags/tagService'
import { ITag } from '../../shared/ITag'

interface ITagsContext {
  loading: boolean
  tags: ITag[]
  selectedTags: number[]
  setSelectedTags: (selectedTags: number[]) => void
}

export const TagsContext = createContext<ITagsContext>({
  loading: false,
  tags: [],
  selectedTags: [],
  setSelectedTags: () => {},
})

export function TagsProvider({ children }: { children: ReactNode }) {
  const { data: tags, isLoading: loading } = useQuery(
    [Queries.GET_TAGS],
    fetchTags,
    {},
  )
  const [selectedTags, setSelectedTags] = useState<number[]>([])

  return (
    <TagsContext.Provider
      value={{
        tags,
        loading,
        selectedTags,
        setSelectedTags,
      }}
    >
      {children}
    </TagsContext.Provider>
  )
}
