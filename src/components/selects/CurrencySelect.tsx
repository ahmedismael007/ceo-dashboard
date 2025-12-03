"use client";

import { useIndex } from "@/lib/api/apiService";
import { PreDefinedSelectProps } from "@/types/globals";
import {
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";
import Image from "next/image";
import { Controller } from "react-hook-form";

export default function CurrencySelect({
  dict,
  control,
  errors,
  size,
}: PreDefinedSelectProps) {
  const { data: currencies } = useIndex("accounting/currencies");

  return (
    <FormControl error={!!errors.currency} fullWidth>
      <InputLabel shrink> {dict.attributes.currency}</InputLabel>
      <Controller
        control={control}
        name="currency"
        render={({ field }) => (
          <Select
            {...field}
            value={field.value ?? ""}
            displayEmpty
            label={dict.attributes.currency}
            size={size}
          >
            <MenuItem value="" disabled>
              {dict.options.select_currency}
            </MenuItem>
            {currencies.map((c: any) => (
              <MenuItem key={c.code} value={c.code}>
                <div className="flex items-center gap-3">
                  <Image
                    src={c.flag}
                    alt={c.label}
                    width={10}
                    height={5}
                    className="w-6 h-4"
                  />
                  {`${c.label} - ${c.symbol}`}
                </div>
              </MenuItem>
            ))}
          </Select>
        )}
      />{" "}
      <FormHelperText>{errors.currency?.message}</FormHelperText>
    </FormControl>
  );
}
