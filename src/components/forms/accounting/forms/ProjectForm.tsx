"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { useForm } from "react-hook-form";
import { getProjectSchema } from "../schemas/projectSchema";
import { Box, Grid } from "@mui/system";
import { useFormSubmit } from "@/hooks/useFormSubmit";
import { ProjectFormValues } from "@/schemas/projectSchema";
import { FormFields } from "@/components/forms/configs/types";
import FieldsRenderer from "@/components/forms/configs/fields/FieldsRenderer";
import FormLayout from "@/components/forms/configs/components/FormLayout";
import SubmitButton from "@/components/forms/configs/components/SubmitButton";

export default function ProjectForm({
  dict,
  title,
}: {
  dict: any;
  title: string;
}) {
  const formMethods = useForm({
    defaultValues: { name: "" },
    resolver: zodResolver(getProjectSchema(dict)),
  });

  const fields: FormFields = [
    {
      name: `name`,
      label: dict.attributes.name,
      type: "text",
      required: true,
    },
  ];

  const { submit, loading } = useFormSubmit();

  const onSubmit = async (data: ProjectFormValues) => {
    await submit(data, {
      apiPath: "projects",
      mode: "create",
    });
  };

  return (
    <FormLayout title={title}>
      <Box component={"form"} onSubmit={formMethods.handleSubmit(onSubmit)}>
        <Grid container spacing={2}>
          <Grid size={{ sm: 12, md: 6 }}>
            <FieldsRenderer fields={fields} control={formMethods.control} />
          </Grid>
        </Grid>

        <SubmitButton title={dict.buttons.create_data} loading={loading} />
      </Box>
    </FormLayout>
  );
}
