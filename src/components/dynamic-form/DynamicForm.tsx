"use client";
import React, { useEffect, useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Snackbar, Alert, Button, Typography, Skeleton } from "@mui/material";
import {
  DynamicFormProps,
  FormFieldConfig,
  FormMode,
  FormSection,
} from "@/types/formConfig";
import { SnackbarProps } from "@/types/globals";
import { Box } from "@mui/system";
import DynamicField from "./DynamicField";
import LineItemsSection from "../forms/LineItemsForm";
import CompanyData from "../CompanyData";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import { useParams } from "next/navigation";
import { schemaMap } from "@/schemas/schemaMap";
import api from "@/lib/api/api";
import set from "lodash/set";
import { buildFormData, hasFile } from "@/lib/utils/dynamicForm";
import { sanitizeValues } from "@/lib/utils/sanitizeValues";
import CompanyLogoForm from "../forms/CompanyLogoForm";

const DynamicForm: React.FC<DynamicFormProps> = ({ config, schema }) => {
  const params = useParams();
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState<SnackbarProps>({
    open: false,
    message: "",
    severity: "success",
  });
  const schemaFn = schemaMap[schema];
  const zodSchema = schemaFn ? schemaFn(config.dict, config.lang) : undefined;

  const fields = config.sections
    .filter(
      (s): s is FormSection & { fields: FormFieldConfig[] } => s.type == "form"
    )
    .flatMap((s) => s.fields);

  const defaultValues = fields.reduce<Record<string, any>>((acc, f) => {
    set(acc, f.name, f.defaultValue ?? "");
    return acc;
  }, {});

  const methods = useForm({
    resolver: zodSchema ? zodResolver(zodSchema) : undefined,
    defaultValues: defaultValues,
  });

  useEffect(() => {
    if (config.mode === FormMode.EDIT && config.submitUrl) {
      setLoading(true);
      api
        .get(`${config.submitUrl}/${params.id}`)
        .then((res) => {
          console.log(res.data.data);

          const clean = sanitizeValues(res.data.data);

          methods.reset(clean);
        })
        .catch((err) => {
          setSnackbar({
            open: true,
            message: config.dict.messages.failed,
            severity: "error",
          });
        })
        .finally(() => setLoading(false));
    }
  }, [config.submitUrl, config.mode]);

  const onSubmit = async (values: any) => {
    try {
      setLoading(true);

      const method = config.method ?? (config.mode === "edit" ? "PUT" : "POST");
      const url =
        config.mode === "edit" && config.submitUrl
          ? `${config.submitUrl}/${params.id}`
          : config.submitUrl;

      let payload: any = values;

      if (hasFile(values)) {
        payload = buildFormData(values);
      }

      let res: any;
      if (method === "PUT") {
        res = await api.put(url!, payload);
      } else {
        res = await api.post(url!, payload);
      }

      setSnackbar({
        open: true,
        message: res.data?.message || config.dict.messages.saved_successfully,
        severity: "success",
      });
    } catch (err: any) {
      setSnackbar({
        open: true,
        message: err.response?.data?.message || config.dict.messages.failed,
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <FormProvider {...methods}>
        <Box
          component={"form"}
          onSubmit={methods.handleSubmit(onSubmit, (e) => console.log(e))}
          className="grid grid-cols-1 gap-5"
        >
          <Box
            className={`grid grid-cols-1 md:grid-cols-${config.layout} gap-10`}
          >
            {config.sections.map((section, index) => (
              <Box key={index} className={`col-span-${section.colSpan ?? 1} `}>
                {section.type === "form" && (
                  <Box
                    className={`  grid grid-cols-1 gap-4 md:grid-cols-${
                      section.layout ?? 1
                    }  `}
                  >
                    {section.title && (
                      <Typography
                        className={`col-span-${section.layout}`}
                        variant="h6"
                      >
                        {section.title}
                      </Typography>
                    )}
                    {section.fields?.map((field) => (
                      <Box
                        key={field.name}
                        className={`col-span-${field.colSpan ?? 1}`}
                      >
                        <Box>
                          {loading ? (
                            <Skeleton height={30} variant="rectangular" />
                          ) : (
                            <DynamicField key={field.name} field={field} />
                          )}
                        </Box>
                      </Box>
                    ))}
                  </Box>
                )}

                {section.type === "component" && (
                  <Box className="grid grid-cols-1 gap-5 ">
                    {section.title && (
                      <Typography variant="h6">{section.title}</Typography>
                    )}
                    {section.component === "lineItems" && (
                      <LineItemsSection
                        control={methods.control}
                        dict={config.dict}
                        lang={config.lang}
                        errors={methods.formState.errors}
                        watch={methods.watch}
                      />
                    )}
                    {section.component === "companyData" && (
                      <CompanyData dict={config.dict} />
                    )}
                    {section.component === "companyLogo" && (
                      <CompanyLogoForm dict={config.dict} />
                    )}
                  </Box>
                )}
              </Box>
            ))}
          </Box>

          <Box display={"flex"} justifyContent={"end"} pt={5}>
            <Button
              type="submit"
              disabled={methods.formState.isSubmitting}
              variant="contained"
              loading={methods.formState.isSubmitting}
              loadingPosition="start"
              startIcon={<BookmarkBorderIcon />}
            >
              {methods.formState.isSubmitting
                ? config.dict.buttons.loading
                : config.mode === "edit"
                ? config.dict.buttons.update_data
                : config.dict.buttons.create_data}
            </Button>
          </Box>
        </Box>
      </FormProvider>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default DynamicForm;
