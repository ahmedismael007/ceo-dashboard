import { useSnackbar } from "@/context/SnackbarContext";
import { store, update } from "@/lib/api/apiService";
import axios from "axios";
import React from "react";

type FormMode = "create" | "update";

type SubmitOptions<T> = {
  mode?: FormMode;
  apiPath: string;
  id?: string | number;
  onSuccess?: (res: any) => void;
  onError?: (err: any) => void;
};

export function useFormSubmit<T>() {
  const [loading, setLoading] = React.useState(false);

  const { showSnackbar } = useSnackbar();

  const submit = async (payload: T, options: SubmitOptions<T>) => {
    try {
      setLoading(true);

      let res: any;

      if (options.mode === "update" && options.id !== undefined) {
        res = await update<T>(options.apiPath, options.id, payload);
      } else {
        res = await store<T>(options.apiPath, payload);
      }

      showSnackbar(res?.data?.message || "Saved successfully", "success");

      options.onSuccess?.(res);
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        showSnackbar(err.response?.data?.message, "error");
        options.onError?.(err);
      } else {
        showSnackbar("Something went wrong", "error");
        options.onError?.(err);
      }
    } finally {
      setLoading(false);
    }
  };

  return { submit, loading };
}
