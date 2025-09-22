"use client"

import { useState } from "react"
import { store, update } from "@/lib/api/apiService"

type FormMode = "create" | "update"

interface UseFormPostOptions<T> {
    resource: string
    mode?: FormMode
    id?: string | number // required if mode === "update"
    onSuccess?: (data: T) => void
    onError?: (error: any) => void
}

export function useSubmit<T = any>({
    resource,
    mode = "create",
    id,
    onSuccess,
    onError,
}: UseFormPostOptions<T>) {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<any>(null)

    const submit = async (payload: Partial<T>) => {
        try {
            setLoading(true)
            setError(null)

            let data
            if (mode === "update" && id !== undefined) {
                data = await update<T>(resource, id, payload)
            } else {
                data = await store<T>(resource, payload)
            }

            onSuccess?.(data)
            return data
        } catch (err) {
            setError(err)
            onError?.(err)
            throw err
        } finally {
            setLoading(false)
        }
    }

    return {
        submit,
        loading,
        error,
    }
}

export default useSubmit
