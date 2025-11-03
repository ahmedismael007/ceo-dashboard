import useSWR from "swr";
import api from "./api";

type QueryParams = Record<string, string | number | boolean | undefined>;
type ApiResponse<T> = {
  data: T;
  message?: string;
  [key: string]: any;
};

function buildQuery(params?: QueryParams): string {
  if (!params) return "";
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined) query.append(key, String(value));
  });
  return `?${query.toString()}`;
}

export function useIndex<T>(resource: string, params?: QueryParams) {
  const query = buildQuery(params);

  const { data, error, mutate, isLoading } = useSWR<{ data: T[]; meta?: any }>(
    `${resource}${query}`,
    (url: string) => api.get(url).then((res) => res.data)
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
