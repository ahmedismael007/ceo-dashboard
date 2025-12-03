import set from "lodash/set";
import isPlainObject from "lodash/isPlainObject";

export function hasFile(obj: any): boolean {
  if (!obj) return false;
  if (obj instanceof File || obj instanceof Blob) return true;
  if (Array.isArray(obj)) return obj.some(hasFile);
  if (isPlainObject(obj)) return Object.values(obj).some(hasFile);
  return false;
}

export function buildFormData(
  obj: Record<string, any>,
  form?: FormData,
  namespace?: string
): FormData {
  const formData = form || new FormData();

  Object.entries(obj).forEach(([key, value]) => {
    const formKey = namespace ? `${namespace}[${key}]` : key;

    if (value instanceof File || value instanceof Blob) {
      formData.append(formKey, value);
    } else if (Array.isArray(value)) {
      value.forEach((v, i) => {
        buildFormData({ [i]: v }, formData, formKey);
      });
    } else if (isPlainObject(value)) {
      buildFormData(value, formData, formKey);
    } else if (value !== undefined && value !== null) {
      formData.append(formKey, value.toString());
    }
  });

  return formData;
}
