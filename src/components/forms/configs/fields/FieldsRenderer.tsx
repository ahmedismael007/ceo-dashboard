import React from "react";
import { FieldConfig, FieldsRendererProps } from "../types";
import { CustomTextField } from "./CustomTextField";
import { Grid } from "@mui/system";
import CustomTextareaField from "./CustomTextareaField";

export default function FieldsRenderer({
  fields,
  control,
  dict,
  lang,
}: FieldsRendererProps) {
  return (
    <Grid container spacing={2}>
      {fields.map((field: FieldConfig, index) => {
        switch (field.type) {
          case "text":
          case "number":
            return (
              <Grid
                size={{ xs: 12, sm: 12, md: field.colSpan ?? 12 }}
                key={index}
              >
                <CustomTextField
                  control={control}
                  name={field.name}
                  label={field.label}
                  required={field.required}
                  type={field.type}
                />
              </Grid>
            );
          case "textarea":
            return (
              <Grid
                size={{ xs: 12, sm: 12, md: field.colSpan ?? 12 }}
                key={index}
              >
                <CustomTextareaField
                  control={control}
                  name={field.name}
                  label={field.label}
                  required={field.required}
                  type={field.type}
                  rows={field.rows}
                />
              </Grid>
            );
          default:
            return null;
        }
      })}
    </Grid>
  );
}
