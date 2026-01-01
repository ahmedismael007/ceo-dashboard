"use client";
import { AutoCompleteProps } from "@/types/globals";
import BaseAutoComplete from "./BaseAutoComplete";
import FormDialog from "../dialogs/FormDialog";
import React from "react";

export default function BranchAutoComplete({
  dict,
  control,
  name = "branch_id",
  label,
  fetchUrl = "accounting/branches",
  optionLabel = "name",
  optionValue = "id",
  size,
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
        size={size}
        onCreate={onCreate}
      />

      <FormDialog
        title={dict.pages.create_project}
        open={isDialogOpen}
        onClose={() => {}}
      >
        d
      </FormDialog>
    </>
  );
}
