import React from "react";
import { Controller, useFormContext, useFieldArray } from "react-hook-form";
import {
  TextField,
  Checkbox,
  Select,
  MenuItem,
  Button,
  FormControl,
  FormHelperText,
  InputLabel,
  FormControlLabel,
} from "@mui/material";
import { FormFieldConfig } from "@/types/formConfig";
import CurrencySelect from "../selects/CurrencySelect";
import Date from "../common/Date";
import { Box } from "@mui/system";
import CustomerAutoComplete from "../autocompletes/CustomerAutoComplete";
import ProjectAutoComplete from "../autocompletes/ProjectAutoComplete";
import get from "lodash/get";
import AccountsSelect from "../selects/AccountsSelect";
import CostCenterAutoComplete from "../autocompletes/CostCenterAutoComplete";
import CountrySelect from "../selects/CountrySelect";
import ActivitySelect from "../selects/ActivitySelect";
import TaxTypeSelect from "../selects/TaxTypeSelect";

interface DynamicFieldProps {
  field: FormFieldConfig;
}

const DynamicField: React.FC<DynamicFieldProps> = ({ field }) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  const error = get(errors, field.name);

  switch (field.type) {
    case "text":
    case "number":
      return (
        <Controller
          name={field.name}
          control={control}
          render={({ field: controllerField }) => (
            <TextField
              {...controllerField}
              type={field.type === "number" ? "number" : "text"}
              label={field.label}
              fullWidth
              error={!!error}
              helperText={error?.message as string}
              size={field.size || "small"}
            />
          )}
        />
      );

    case "textarea":
      return (
        <Controller
          name={field.name}
          control={control}
          render={({ field: controllerField }) => (
            <TextField
              {...controllerField}
              type={"textarea"}
              label={field.label}
              fullWidth
              multiline
              rows={3}
              error={!!error}
              helperText={error?.message as string}
              size={field.size || "small"}
            />
          )}
        />
      );

    case "checkbox":
      return (
        <Controller
          name={field.name}
          control={control}
          render={({ field: controllerField }) => (
            <FormControlLabel
              control={
                <Checkbox
                  {...controllerField}
                  checked={!!controllerField.value}
                  size={field.size || "small"}
                />
              }
              label={field.label}
            />
          )}
        />
      );

    case "select":
      return (
        <Controller
          name={field.name}
          control={control}
          render={({ field: controllerField, fieldState: { error } }) => (
            <FormControl fullWidth error={!!error}>
              <InputLabel shrink> {field.label}</InputLabel>
              <Select
                {...controllerField}
                fullWidth
                label={field.label}
                displayEmpty
                size={field.size || "small"}
              >
                {field.options?.map((opt) => (
                  <MenuItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </MenuItem>
                ))}
              </Select>
              <FormHelperText>{error?.message as string}</FormHelperText>
            </FormControl>
          )}
        />
      );

    case "date":
      return (
        <Date
          label={field.label}
          name={field.name}
          control={control}
          size={field.size || "small"}
          errors={!!error}
        />
      );

    case "array":
      if (!field.fields) return null;
      const {
        fields: arrayFields,
        append,
        remove,
      } = useFieldArray({
        control,
        name: field.name,
      });

      return (
        <Box>
          <InputLabel>{field.label}</InputLabel>
          {arrayFields.map((item, index) => (
            <Box key={item.id}>
              {field.fields!.map((subField) => (
                <DynamicField
                  key={subField.name}
                  field={{
                    ...subField,
                    name: `${field.name}[${index}].${subField.name}`,
                  }}
                />
              ))}
              <Button color="error" onClick={() => remove(index)}>
                Remove
              </Button>
            </Box>
          ))}
          <Button onClick={() => append({})}>Add {field.label}</Button>
        </Box>
      );

    case "account":
      return (
        <AccountsSelect
          dict={field.dict}
          control={control}
          lang={field.lang}
          errors={errors}
          label={field.label}
          name={field.name}
        />
      );

    case "autocomplete":
      switch (field.name) {
        case "currency":
          return (
            <CurrencySelect
              dict={field.dict}
              control={control}
              errors={errors}
              size={field.size || "small"}
              disabled={field.disabled}
            />
          );
        case "country":
          return (
            <CountrySelect
              dict={field.dict}
              control={control}
              errors={errors}
              size={field.size || "small"}
              disabled={field.disabled}
            />
          );

        case "customer_id":
          return (
            <CustomerAutoComplete
              dict={field.dict}
              lang={field.lang as string}
              control={control}
              label={field.label}
            />
          );
        case "project_id":
          return (
            <ProjectAutoComplete
              dict={field.dict}
              lang={field.lang as string}
              control={control}
              label={field.label}
            />
          );
        case "cost_center_id":
          return (
            <CostCenterAutoComplete
              dict={field.dict}
              control={control}
              label={field.label}
              lang={field.lang as string}
            />
          );
        case "activity":
          return (
            <ActivitySelect
              dict={field.dict}
              control={control}
              label={field.label}
              lang={field.lang as string}
              errors={errors}
            />
          );
        case "tax_type":
          return (
            <TaxTypeSelect
              dict={field.dict}
              control={control}
              label={field.label}
              lang={field.lang as string}
              errors={errors}
            />
          );
      }

    default:
      return null;
  }
};

export default DynamicField;
