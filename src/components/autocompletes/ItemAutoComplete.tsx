"use client";
import { AutoCompleteProps } from "@/types/globals";
import BaseAutoComplete from "./BaseAutoComplete";
import React from "react";

export default function ItemAutoComplete({
  dict,
  rules,
  control,
  name = "item_id",
  label,
  fetchUrl = "accounting/items",
  optionLabel = "name",
  optionValue = "id",
  perPage = 10,
  size,
  mode,
  addButtonLabel,
}: AutoCompleteProps) {
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);

  const closeDialog = () => setIsDialogOpen(false);

  const onCreate = () => setIsDialogOpen(true);

  return (
    <>
      <BaseAutoComplete
        dict={dict}
        control={control}
        name={name}
        label={label}
        fetchUrl={fetchUrl}
        optionLabel={optionLabel}
        optionValue={optionValue}
        perPage={perPage}
        rules={rules}
        size={size}
        onCreate={onCreate}
        mode={mode}
        addButtonLabel={addButtonLabel}
      />
    </>
  );
}
