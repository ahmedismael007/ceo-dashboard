type Primitive = string | number | boolean | null | undefined;

export function normalizeFormData<T>(obj: T): T {
  if (obj === null || obj === undefined) {
    // Normalize only to empty string (for string fields)
    return "" as unknown as T;
  }

  if (Array.isArray(obj)) {
    return obj.map((item) => normalizeFormData(item)) as unknown as T;
  }

  if (typeof obj === "object") {
    const normalized: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(obj)) {
      // Only normalize nulls, keep numbers/booleans as they are
      normalized[key] =
        value === null
          ? "" // for string-like fields
          : normalizeFormData(value as Primitive);
    }
    return normalized as T;
  }

  return obj;
}
