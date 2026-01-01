"use client";
import React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { getManualJournalSchema } from "@/schemas/manualJournalSchema";
import {
  Controller,
  FormProvider,
  useFieldArray,
  useForm,
  useWatch,
} from "react-hook-form";
import Date from "@/components/common/Date";
import { Box, Container, Grid } from "@mui/system";
import {
  Alert,
  Button,
  Snackbar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import AccountsSelect from "../../selects/AccountsSelect";
import CurrencySelect from "../../selects/CurrencySelect";
import TaxRateAutoComplete from "../../autocompletes/TaxRateAutoComplete";
import CustomerAutoComplete from "../../autocompletes/CustomerAutoComplete";
import ProjectAutoComplete from "../../autocompletes/ProjectAutoComplete";
import BranchAutoComplete from "../../autocompletes/BranchAutoComplete copy";
import CostCenterAutoComplete from "../../autocompletes/CostCenterAutoComplete";
import AddIcon from "@mui/icons-material/Add";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import api from "@/lib/api/api";
import { useParams } from "next/navigation";
import { SnackbarProps } from "@/types/globals";
import { sanitizeValues } from "@/lib/utils/sanitizeValues";

export default function ManualJournalForm({ dict, lang, mode }: any) {
  const params = useParams();
  const [loading, setLoading] = React.useState(false);
  const [snackbar, setSnackbar] = React.useState<SnackbarProps>({
    open: false,
    message: "",
    severity: "success",
  });
  const [taxRates, setTaxRates] = React.useState<any[]>([]);

  const columns = [
    dict.attributes.description,
    dict.attributes.account_id,
    dict.attributes.currency,
    dict.attributes.exchange_rate,
    dict.attributes.debit,
    dict.attributes.credit,
    dict.attributes.debit_dc,
    dict.attributes.credit_dc,
    dict.attributes.tax_rate_id,
    dict.attributes.customer_id,
    dict.attributes.project_id,
    dict.attributes.branch_id,
    dict.attributes.cost_center_id,
  ];

  const methods = useForm({
    defaultValues: {
      date: "",
      reference: "",
      notes: "",

      journal_line_items: [
        {
          account_id: "",
          description: "",
          currency: "",
          exchange_rate: 1,
          debit: 0,
          credit: 0,
          debit_dc: 0,
          credit_dc: 0,

          tax_rate_id: "",
          customer_id: "",
          project_id: "",
          branch_id: "",
          cost_center_id: "",
        },
      ],
    },
    resolver: zodResolver(getManualJournalSchema(dict)),
  });

  const { fields, append } = useFieldArray({
    control: methods.control,
    name: "journal_line_items",
  });

  const items =
    useWatch({
      control: methods.control,
      name: "journal_line_items",
    }) || [];

  const totalDebitDC = items.reduce((sum, item) => {
    return Math.abs(Number(item.debit || 0)) >
      Math.abs(Number(item.credit || 0))
      ? sum +
          Number(item.debit || 0) -
          Number(item.credit || 0) * Number(item.exchange_rate)
      : sum;
  }, 0);
  const totalCreditDC = items.reduce((sum, item) => {
    return Math.abs(Number(item.credit || 0)) >
      Math.abs(Number(item.debit || 0))
      ? sum +
          Number(item.credit || 0) -
          Number(item.debit || 0) * Number(item.exchange_rate)
      : sum;
  }, 0);

  const subTotal = totalDebitDC - totalCreditDC;

  const taxTotals = items.reduce((acc: any, item) => {
    const taxId = item.tax_rate_id;

    if (!taxId || taxId === 0) return acc;

    const taxDebit =
      Math.abs(item.debit || 0) > Math.abs(item.credit || 0)
        ? (Number(item.debit || 0) - Number(item.credit || 0)) *
          (taxRates.find((tr: any) => tr.id === item.tax_rate_id).tax_rate /
            100) *
          item.exchange_rate
        : 0;
    const taxCredit =
      Math.abs(item.credit || 0) > Math.abs(item.debit || 0)
        ? (Number(item.credit || 0) - Number(item.debit || 0)) *
          (taxRates.find((tr: any) => tr.id === item.tax_rate_id).tax_rate /
            100) *
          item.exchange_rate
        : 0;
    const taxAmount =
      (Number(item.debit || 0) - Number(item.credit || 0)) *
      (taxRates.find((tr: any) => tr.id === item.tax_rate_id).tax_rate / 100) *
      item.exchange_rate;

    if (!acc[taxId]) {
      acc[taxId] = {
        tax_name: taxRates.find((tr: any) => tr.id === item.tax_rate_id)?.name[
          lang
        ],
        total: 0,
        taxDebit: 0,
        taxCredit: 0,
      };
    }

    acc[taxId].total += taxAmount;

    acc[taxId].taxDebit += taxDebit;

    acc[taxId].taxCredit += taxCredit;

    return acc;
  }, {});

  const taxList = Object.values(taxTotals);

  const totalTax = taxList.reduce((acc, item: any) => acc + item.total, 0);

  const total: number = Number(Number(totalTax) + subTotal);

  React.useEffect(() => {
    const fetchTaxRates = async () =>
      await api
        .get("accounting/tax-rates", {
          params: { per_page: 500 },
        })
        .then((res) => setTaxRates(res.data.data));

    fetchTaxRates();
  }, []);

  React.useEffect(() => {
    if (mode == "edit") {
      setLoading(true);
      api
        .get(`accounting/journals/${params.id}`)
        .then((res) => {
          const clean = sanitizeValues(res.data.data);

          methods.reset(clean);
        })
        .catch((err) => {
          setSnackbar({
            open: true,
            message: dict.messages.failed,
            severity: "error",
          });
        })
        .finally(() => setLoading(false));
    }
  }, [mode]);

  const onSubmit = async (values: any) => {
    try {
      setLoading(true);

      const method = mode === "edit" ? "PUT" : "POST";
      const url =
        mode === "edit"
          ? `accounting/journals/${params.id}`
          : "accounting/journals";

      let payload: any = values;

      let res: any;
      if (method === "PUT") {
        res = await api.put(url!, payload);
      } else {
        res = await api.post(url!, payload);
      }

      setSnackbar({
        open: true,
        message: res.data?.message || dict.messages.saved_successfully,
        severity: "success",
      });
    } catch (err: any) {
      setSnackbar({
        open: true,
        message: err.response?.data?.message || dict.messages.failed,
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
          onSubmit={methods.handleSubmit(onSubmit, (e) => {
            console.log(e);
          })}
        >
          <Grid container spacing={5}>
            <Grid size={{ sm: 12, md: 6 }}>
              <Box display={"flex"} flexDirection={"column"} gap={2}>
                <Date
                  name="date"
                  label={dict.attributes.date}
                  control={methods.control}
                  size="small"
                />
                <Controller
                  name="reference"
                  control={methods.control}
                  render={({ field, fieldState: { error } }) => (
                    <TextField
                      {...field}
                      label={dict.attributes.reference}
                      fullWidth
                      error={!!error}
                      helperText={error?.message as string}
                    />
                  )}
                />
                <Controller
                  name="notes"
                  control={methods.control}
                  render={({ field, fieldState: { error } }) => (
                    <TextField
                      {...field}
                      multiline
                      rows={2}
                      label={dict.attributes.notes}
                      fullWidth
                      error={!!error}
                      helperText={error?.message as string}
                    />
                  )}
                />
              </Box>
            </Grid>
            <Grid size={{ sm: 12, md: 6 }}>
              <Box
                sx={{
                  borderRadius: 1,
                  bgcolor: "secondary.main",
                  py: 2,
                  width: "100%",
                  height: "100%",
                }}
              >
                <Container>
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell></TableCell>
                          <TableCell>{dict.attributes.debit_dc}</TableCell>
                          <TableCell>{dict.attributes.credit_dc}</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        <TableRow sx={{ "& td": { border: 0 } }}>
                          <TableCell>{dict.attributes.sub_total}</TableCell>
                          <TableCell>{totalDebitDC.toFixed(2)}</TableCell>
                          <TableCell dir="ltr">
                            -{totalCreditDC.toFixed(2)}
                          </TableCell>
                        </TableRow>

                        {taxList.map((tax: any, index) => (
                          <TableRow key={index}>
                            <TableCell>{tax.tax_name}</TableCell>
                            <TableCell>{tax.taxDebit.toFixed(2)}</TableCell>
                            <TableCell dir="ltr">
                              -{tax.taxCredit.toFixed(2)}
                            </TableCell>
                          </TableRow>
                        ))}

                        <TableRow
                          sx={{
                            "& td": {
                              borderBottom: 0,
                            },
                          }}
                        >
                          <TableCell
                            sx={{ "& td": { borderTop: 0 } }}
                          ></TableCell>
                          <TableCell
                            sx={{
                              borderTop: "1px solid",
                              borderColor: "divider",
                              color: "text.secondary",
                            }}
                          >
                            {dict.attributes.balance}
                          </TableCell>
                          <TableCell
                            sx={{
                              borderTop: "1px solid",
                              borderColor: "divider",
                            }}
                            dir="ltr"
                          >
                            <Typography
                              color={total == 0 ? "success" : "error"}
                            >
                              {total.toFixed(2)}
                            </Typography>
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Container>
              </Box>
            </Grid>
            <Grid size={{ sm: 12 }}>
              <Typography variant="h6">{dict.attributes.journals}</Typography>
              <TableContainer>
                <Table sx={{ textWrap: "nowrap", width: "max-content" }}>
                  <TableHead>
                    <TableRow>
                      {columns.map((column) => (
                        <TableCell key={column}>{column}</TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {fields.map((field, index) => (
                      <TableRow key={field.id}>
                        <TableCell>
                          <Controller
                            name={`journal_line_items.${index}.description`}
                            control={methods.control}
                            render={({ field, fieldState: { error } }) => (
                              <TextField
                                {...field}
                                label={dict.attributes.description}
                                fullWidth
                                error={!!error}
                                helperText={error?.message as string}
                              />
                            )}
                          />
                        </TableCell>
                        <TableCell sx={{ minWidth: 250 }}>
                          <AccountsSelect
                            dict={dict}
                            control={methods.control}
                            name={`journal_line_items.${index}.account_id`}
                            errors={methods.formState.errors}
                          />
                        </TableCell>

                        <TableCell>
                          <CurrencySelect
                            dict={dict}
                            control={methods.control}
                            errors={methods.formState.errors}
                            name={`journal_line_items.${index}.currency`}
                          />
                        </TableCell>

                        <TableCell>
                          <Controller
                            name={`journal_line_items.${index}.exchange_rate`}
                            control={methods.control}
                            render={({ field, fieldState: { error } }) => (
                              <TextField
                                type="number"
                                {...field}
                                label={dict.attributes.exchange_rate}
                                fullWidth
                                error={!!error}
                                helperText={error?.message as string}
                              />
                            )}
                          />
                        </TableCell>
                        <TableCell>
                          <Controller
                            name={`journal_line_items.${index}.debit`}
                            control={methods.control}
                            render={({ field, fieldState: { error } }) => (
                              <TextField
                                type="number"
                                {...field}
                                label={dict.attributes.debit}
                                fullWidth
                                error={!!error}
                                helperText={error?.message as string}
                              />
                            )}
                          />
                        </TableCell>
                        <TableCell>
                          <Controller
                            name={`journal_line_items.${index}.credit`}
                            control={methods.control}
                            render={({ field, fieldState: { error } }) => (
                              <TextField
                                type="number"
                                {...field}
                                label={dict.attributes.credit}
                                fullWidth
                                error={!!error}
                                helperText={error?.message as string}
                              />
                            )}
                          />
                        </TableCell>
                        <TableCell>
                          <Controller
                            name={`journal_line_items.${index}.debit_dc`}
                            control={methods.control}
                            render={({ field, fieldState: { error } }) => (
                              <TextField
                                type="number"
                                {...field}
                                label={dict.attributes.debit_dc}
                                fullWidth
                                disabled
                                value={
                                  methods.watch(
                                    `journal_line_items.${index}.debit`
                                  ) *
                                  methods.watch(
                                    `journal_line_items.${index}.exchange_rate`
                                  )
                                }
                              />
                            )}
                          />
                        </TableCell>
                        <TableCell>
                          <Controller
                            name={`journal_line_items.${index}.credit_dc`}
                            control={methods.control}
                            render={({ field, fieldState: { error } }) => (
                              <TextField
                                type="number"
                                {...field}
                                label={dict.attributes.credit_dc}
                                fullWidth
                                disabled
                                value={
                                  methods.watch(
                                    `journal_line_items.${index}.credit`
                                  ) *
                                  methods.watch(
                                    `journal_line_items.${index}.exchange_rate`
                                  )
                                }
                              />
                            )}
                          />
                        </TableCell>
                        <TableCell sx={{ minWidth: 300 }}>
                          <TaxRateAutoComplete
                            dict={dict}
                            control={methods.control}
                            name={`journal_line_items.${index}.tax_rate_id`}
                            label={dict.attributes.tax_rate_id}
                            lang={lang}
                          />
                        </TableCell>

                        <TableCell sx={{ minWidth: 250 }}>
                          <CustomerAutoComplete
                            dict={dict}
                            control={methods.control}
                            name={`journal_line_items.${index}.customer_id`}
                            label={dict.attributes.customer_id}
                          />
                        </TableCell>

                        <TableCell>
                          <ProjectAutoComplete
                            dict={dict}
                            control={methods.control}
                            name={`journal_line_items.${index}.project_id`}
                            label={dict.attributes.project_id}
                          />
                        </TableCell>

                        <TableCell>
                          <BranchAutoComplete
                            dict={dict}
                            control={methods.control}
                            name={`journal_line_items.${index}.branch_id`}
                            label={dict.attributes.branch_id}
                          />
                        </TableCell>

                        <TableCell>
                          <CostCenterAutoComplete
                            dict={dict}
                            control={methods.control}
                            name={`journal_line_items.${index}.cost_center_id`}
                            label={dict.attributes.cost_center_id}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
              <Button
                sx={{ pt: 3 }}
                type="button"
                startIcon={<AddIcon />}
                onClick={() =>
                  append({
                    account_id: "",
                    description: "",
                    currency: "",
                    exchange_rate: 1,
                    debit: 0,
                    credit: 0,
                    debit_dc: 0,
                    credit_dc: 0,

                    tax_rate_id: 0,
                    customer_id: 0,
                    project_id: 0,
                    branch_id: 0,
                    cost_center_id: 0,
                  })
                }
              >
                {dict.attributes.add_line_item}
              </Button>
              <Box sx={{ pt: 5 }} display={"flex"} justifyContent={"end"}>
                <Button
                  type="submit"
                  disabled={methods.formState.isSubmitting}
                  variant="contained"
                  loading={methods.formState.isSubmitting}
                  loadingPosition="start"
                  startIcon={<BookmarkBorderIcon />}
                >
                  {methods.formState.isSubmitting
                    ? dict.buttons.loading
                    : mode === "edit"
                    ? dict.buttons.update_data
                    : dict.buttons.create_data}
                </Button>
              </Box>
            </Grid>
          </Grid>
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
}
