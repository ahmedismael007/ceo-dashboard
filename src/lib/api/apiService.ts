import useSWR from "swr";
import api from "./api";

type ApiResponse<T> = {
  data: T[];
  meta?: any;
};

export function useIndex<T>(
  resource: string,
  params: Record<string, any> = {}
) {
  const key = [resource, JSON.stringify(params)] as const;

  const { data, error, mutate, isLoading } = useSWR<ApiResponse<T>>(
    key,
    async ([resource, paramsString]: [string, string]) => {
      const parsedParams = JSON.parse(paramsString);
      const res = await api.get(resource, { params: parsedParams });
      return res.data;
    }
  );

  return {
    res: data,
    data: data?.data ?? [],
    meta: data?.meta,
    error,
    mutate,
    isLoading,
  };
}

export async function show<T>(resource: string, id: string) {
  const { data } = await api.get<ApiResponse<T>>(`${resource}/${id}`);
  return {
    res: data,
    data: data.data,
  };
}

export async function store<T>(resource: string, payload: Partial<T>) {
  const { data } = await api.post<T>(resource, payload);

  return data;
}

export async function update<T>(
  resource: string,
  id: string | number,
  payload: Partial<T>
) {
  const { data } = await api.put<T>(`${resource}/${id}`, payload);
  return data;
}

export async function destroy(resource: string, ids: (string | number)[]) {
  const { data } = await api.delete(resource, { data: { ids } });
  return data;
}
