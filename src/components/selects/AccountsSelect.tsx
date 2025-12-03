"use client";

import { useFlatAccounts } from "@/hooks/useFlatAccounts";

import { PreDefinedSelectProps } from "@/types/globals";
import {
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";
import React from "react";
import { Controller } from "react-hook-form";

export default function AccountsSelect({
  dict,
  control,
  errors,
  lang,
  size,
  name,
  label,
}: PreDefinedSelectProps) {
  const { flatAccounts: accounts } = useFlatAccounts(lang as string);

  return (
    <Controller
      control={control}
      name={name ?? "account_id"}
      render={({ field, fieldState: { error } }) => (
        <FormControl error={!!error} fullWidth>
          <InputLabel shrink>{label ?? dict.attributes.account_id}</InputLabel>

          <Select
            {...field}
            value={field.value ?? ""}
            displayEmpty
            label={label ?? dict.attributes.account_id}
            size={size}
          >
            <MenuItem value="" disabled>
              {dict.options.select_account}
            </MenuItem>
            {accounts?.map((acc: any) => (
              <MenuItem key={acc.id} value={acc.id}>
                {acc.name}
              </MenuItem>
            ))}
          </Select>
          <FormHelperText>{error?.message}</FormHelperText>
        </FormControl>
      )}
    />
  );
}
