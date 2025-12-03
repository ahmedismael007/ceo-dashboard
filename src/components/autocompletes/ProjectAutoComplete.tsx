"use client";
import { AutoCompleteProps } from "@/types/globals";
import BaseAutoComplete from "./BaseAutoComplete";
import FormDialog from "../dialogs/FormDialog";
import React from "react";

export default function ProjectAutoComplete({
  dict,
  rules,
  control,
  name = "project_id",
  label,
  fetchUrl = "accounting/projects",
  optionLabel = "name",
  optionValue = "id",
  perPage = 10,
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
        perPage={perPage}
        rules={rules}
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
