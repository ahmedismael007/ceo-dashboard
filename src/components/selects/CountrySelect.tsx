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

export default function CountrySelect({
  dict,
  control,
  errors,
  size,
  disabled,
}: PreDefinedSelectProps) {
  const { data: countries } = useIndex("accounting/countries");

  return (
    <Controller
      control={control}
      name="country"
      render={({ field, fieldState: { error } }) => (
        <FormControl error={!!error} fullWidth>
          <InputLabel shrink> {dict.attributes.country}</InputLabel>
          <Select
            {...field}
            value={field.value ?? ""}
            displayEmpty
            label={dict.attributes.country}
            size={size}
            disabled={disabled}
          >
            <MenuItem value="" disabled>
              {dict.options.select_country}
            </MenuItem>
            {countries.map((c: any) => (
              <MenuItem key={c.iso3} value={c.iso3}>
                <div className="flex items-center gap-3">
                  {c.flag && (
                    <Image
                      src={c.flag}
                      alt={c.label}
                      width={10}
                      height={5}
                      className="w-6 h-4"
                    />
                  )}

                  {`${c.label}  `}
                </div>
              </MenuItem>
            ))}
          </Select>{" "}
          <FormHelperText>{error?.message}</FormHelperText>
        </FormControl>
      )}
    />
  );
}
