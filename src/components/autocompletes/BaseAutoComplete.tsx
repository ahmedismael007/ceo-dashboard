"use client";

import {
  Autocomplete,
  TextField,
  FormControl,
  FormHelperText,
  Button,
} from "@mui/material";
import { Controller } from "react-hook-form";
import React, { useEffect, useState } from "react";
import api from "@/lib/api/api";
import { AutoCompleteProps } from "@/types/globals";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";

export default function BaseAutoComplete({
  dict,
  lang,
  control,
  name,
  label,
  fetchUrl,
  optionLabel = "name",
  optionValue = "id",
  perPage = 10,
  rules,
  size,
  onCreate,
  mode = "default",
  addButtonLabel = "",
}: AutoCompleteProps) {
  const [page, setPage] = useState(1);
  const [options, setOptions] = useState<any[]>([]);
  const [hasMore, setHasMore] = useState(true);

  const DEFAULT_CREATE_OPTION = (optionLabel: string) => ({
    id: "__create__",
    [optionLabel]: `+ ${dict.options.add}  `,
  });

  React.useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      const res = await api.get(fetchUrl || "", {
        params: { per_page: perPage, page },
      });

      if (!isMounted) return;

      setOptions((prev) => {
        // امنع تكرار العناصر
        const existingIds = new Set(prev.map((o) => o[optionValue]));
        const filtered = res.data.data.filter(
          (o: any) => !existingIds.has(o[optionValue])
        );

        return [...prev, ...filtered];
      });

      if (page >= res.data.last_page) setHasMore(false);
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [page, fetchUrl, perPage, optionValue]);

  const [hasValue, setHasValue] = useState<boolean>(false);

  return (
    <>
      {mode === "chip" && !hasValue ? (
        <Button
          onClick={() => setHasValue(true)}
          startIcon={<AddOutlinedIcon />}
        >
          {addButtonLabel}
        </Button>
      ) : (
        <FormControl fullWidth>
          <Controller
            control={control}
            name={name || ""}
            rules={rules}
            render={({ field, fieldState }) => {
              const createOption = DEFAULT_CREATE_OPTION(optionLabel);

              const mergedOptions = [createOption, ...options];

              return (
                <>
                  <Autocomplete
                    disablePortal
                    onInputChange={(_, value, reason) => {
                      if (reason === "clear") {
                        field.onChange(null);
                      }
                    }}
                    loading={!options.length}
                    options={mergedOptions}
                    isOptionEqualToValue={(o, v) =>
                      o[optionValue] === v?.[optionValue]
                    }
                    getOptionLabel={(o) =>
                      o?.[optionLabel]?.[lang] ?? o?.[optionLabel] ?? ""
                    }
                    value={
                      options.find((opt) => opt[optionValue] === field.value) ||
                      null
                    }
                    onChange={(_, value) => {
                      if (!value) {
                        setHasValue(false);
                      }

                      if (value?.[optionValue] === "__create__") {
                        onCreate?.();
                        return;
                      }

                      field.onChange(value?.[optionValue]);
                    }}
                    slotProps={{
                      listbox: {
                        onScroll: (e) => {
                          const list = e.target as HTMLUListElement;
                          const atBottom =
                            list.scrollTop + list.clientHeight >=
                            list.scrollHeight - 10;

                          if (atBottom && hasMore) {
                            setPage((p) => p + 1);
                          }
                        },
                      },
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label={label}
                        error={!!fieldState.error}
                        size={size}
                      />
                    )}
                    renderOption={(props, option) => {
                      const isCreateOption =
                        option[optionValue] === "__create__";
                      const { key, ...rest } = props;
                      return (
                        <li
                          key={option[optionValue]}
                          {...rest}
                          style={{
                            fontWeight: isCreateOption ? "bold" : "normal",
                            color: isCreateOption
                              ? "var(--color-primary)"
                              : "inherit",

                            paddingTop: isCreateOption ? "10px" : "",
                            paddingBottom: isCreateOption ? "10px" : "",
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                          }}
                        >
                          {option[optionLabel]?.[lang] ?? option[optionLabel]}
                        </li>
                      );
                    }}
                  />

                  <FormHelperText error={!!fieldState.error}>
                    {fieldState.error?.message}
                  </FormHelperText>
                </>
              );
            }}
          />
        </FormControl>
      )}
    </>
  );
}
