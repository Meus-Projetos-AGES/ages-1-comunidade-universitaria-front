import { AxiosError, AxiosRequestConfig } from 'axios'
import { useCallback, useEffect, useState } from 'react'
import Api from '../../services/api'

export default function useFetch<T = unknown>(
    url: string,
    config?: {
        requestConfig?: AxiosRequestConfig
        callbackError?: (Error: AxiosError) => void
    },
) {
    const [data, setData] = useState<T | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<AxiosError | null>(null)

    const refetch = useCallback(async () => {
        setLoading(true)
        try {
            const r = await Api.get<T>(url, config?.requestConfig)
            setData(r.data)
        } catch (e) {
            setError(e as AxiosError)
            config?.callbackError?.(e as AxiosError)
        } finally {
            setLoading(false)
        }
    }, [config, url])

    useEffect(() => {
        void refetch()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return { data, refetch, loading, error }
}
