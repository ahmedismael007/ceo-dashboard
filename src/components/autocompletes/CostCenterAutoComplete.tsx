"use client";
import { AutoCompleteProps } from "@/types/globals";
import BaseAutoComplete from "./BaseAutoComplete";
import FormDialog from "../dialogs/FormDialog";
import React from "react";

export default function CostCenterAutoComplete({
  dict,
  rules,
  lang,
  control,
  name = "cost_center_id",
  label,
  fetchUrl = "accounting/cost-centers",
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
        lang={lang}
        control={control}
        name={name}
        label={label}
        fetchUrl={fetchUrl}
        optionLabel={"name"}
        optionValue={optionValue}
        perPage={perPage}
        rules={rules}
        size={size}
        onCreate={onCreate}
        mode={mode}
        addButtonLabel={addButtonLabel}
      />

      <FormDialog
        title={dict.pages.create_item}
        open={isDialogOpen}
        onClose={() => {}}
      >
        d
      </FormDialog>
    </>
  );
}
