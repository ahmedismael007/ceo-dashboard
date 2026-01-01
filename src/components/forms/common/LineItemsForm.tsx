"use client";
import React from "react";
import { useFieldArray, Controller, Control } from "react-hook-form";
import {
  TextField,
  Button,
  Typography,
  Divider,
  IconButton,
  FormControl,
  Select,
  MenuItem,
} from "@mui/material";
import { Box } from "@mui/system";
import Stamp from "../../common/Stamp";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import ItemAutoComplete from "../../autocompletes/ItemAutoComplete";
import { useFlatAccounts } from "@/hooks/useFlatAccounts";
import AccountsSelect from "../../selects/AccountsSelect";

type LineItemsSectionProps = {
  control: Control<any>;
  dict: any;
  lang: string;
  errors: any;
  watch: any;
};

export default function LineItemsSection({
  control,
  dict,
  lang,
  errors,
  watch,
}: LineItemsSectionProps) {
  const [totalDiscountVisible, setTotalDiscountVisible] = React.useState(false);

  const [discountVisible, setDiscountVisible] = React.useState<
    Record<number, boolean>
  >({});

  const { fields, append, remove } = useFieldArray({
    control,
    name: "line_items",
  });

  React.useEffect(() => {
    console.log(errors);
  }, [errors]);

  const taxOptions = [
    { id: 1, label: dict.attributes.tax_exclusive, value: "tax_exclusive" },
    { id: 2, label: dict.attributes.tax_inclusive, value: "tax_inclusive" },
  ];
  return (
    <Box className="grid grid-cols-1 gap-5 mt-10">
      <Box
        display={"flex"}
        justifyContent={"end"}
        alignItems={"center"}
        gap={1}
      >
        <Typography variant="body2">{dict.attributes.price}</Typography>
        <FormControl>
          <Controller
            name="tax_amount_type"
            control={control}
            render={({ field: controllerField }) => (
              <Select
                {...controllerField}
                fullWidth
                displayEmpty
                value={"tax_exclusive"}
                size={"small"}
              >
                {taxOptions.map((opt) => (
                  <MenuItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </MenuItem>
                ))}
              </Select>
            )}
          />
        </FormControl>{" "}
      </Box>
      <Divider />
      <Box className="grid grid-cols-6 gap-4">
        <Typography className="col-span-3" color="text.secondary">
          {dict.attributes.description}
        </Typography>
        <Typography className="col-span-1" color="text.secondary">
          {dict.attributes.quantity}
        </Typography>
        <Typography className="col-span-1" color="text.secondary">
          {dict.attributes.price}
        </Typography>
        <Box className="flex justify-center">
          <Typography className="col-span-1" color="text.secondary">
            {dict.attributes.total}
          </Typography>
        </Box>
      </Box>
      <Divider />
      {fields.map((item, index) => (
        <Box key={item.id}>
          <Box className="grid grid-cols-6 gap-4">
            <Box className="col-span-3">
              <Box display={"flex"} gap={1}>
                <IconButton color="error" onClick={() => remove(index)}>
                  <DeleteOutlinedIcon />
                </IconButton>
                <Controller
                  name={`line_items.${index}.description`}
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label={dict.attributes.description}
                      fullWidth
                      error={!!errors?.line_items?.[index]?.description}
                      helperText={
                        errors?.line_items?.[index]?.description?.message
                      }
                    />
                  )}
                />
              </Box>
              <Box paddingInlineStart={6}>
                <Box>
                  <ItemAutoComplete
                    lang={lang}
                    control={control}
                    dict={dict}
                    label={dict.attributes.item_id}
                    mode="chip"
                    addButtonLabel={dict.buttons.product}
                  />
                </Box>
              </Box>
            </Box>
            <Controller
              name={`line_items.${index}.quantity`}
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  type="number"
                  label={dict.attributes.quantity}
                  error={!!errors?.line_items?.[index]?.quantity}
                  helperText={errors?.line_items?.[index]?.quantity?.message}
                />
              )}
            />
            <Box>
              <Controller
                name={`line_items.${index}.price`}
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    type="number"
                    label={dict.attributes.price}
                    error={!!errors?.line_items?.[index]?.price}
                    helperText={errors?.line_items?.[index]?.price?.message}
                  />
                )}
              />
              <Box>
                <ItemAutoComplete
                  lang={lang}
                  control={control}
                  dict={dict}
                  label={dict.attributes.tax_rate_id}
                  mode="chip"
                  addButtonLabel={dict.buttons.tax_rate}
                />
              </Box>
            </Box>
            <Box className="flex justify-center items-center">
              {(() => {
                const quantity = watch(`line_items.${index}.quantity`);
                const price = watch(`line_items.${index}.price`);

                const subtotal = (Number(quantity) || 0) * (Number(price) || 0);

                return (
                  <Box>
                    <Box display={"flex"} justifyContent={"center"} gap={2}>
                      <Typography className="text-center">
                        {subtotal.toFixed(2)}
                      </Typography>
                      <Typography>{watch("currency")}</Typography>
                    </Box>
                    <Box>
                      <Controller
                        name={`line_items.${index}.discount_percent`}
                        control={control}
                        render={({ field }) => {
                          const visible = discountVisible[index] ?? false;

                          return (
                            <>
                              {visible ? (
                                <TextField
                                  type="number"
                                  {...field}
                                  label={dict.attributes.discount_percent}
                                  fullWidth
                                  value={field.value ?? ""}
                                  onBlur={() => {
                                    if ((field.value ?? 0) == 0) {
                                      setDiscountVisible((p) => ({
                                        ...p,
                                        [index]: false,
                                      }));
                                    }
                                  }}
                                />
                              ) : (
                                <Button
                                  startIcon={<AddOutlinedIcon />}
                                  onClick={() =>
                                    setDiscountVisible((p) => ({
                                      ...p,
                                      [index]: true,
                                    }))
                                  }
                                >
                                  {dict.attributes.discount}
                                </Button>
                              )}
                            </>
                          );
                        }}
                      />
                    </Box>
                  </Box>
                );
              })()}
            </Box>
          </Box>
          <Divider />
        </Box>
      ))}

      <Box>
        <Button
          variant="outlined"
          startIcon={<AddOutlinedIcon />}
          onClick={() =>
            append({
              description: "",
              quantity: 1,
              price: 0,
              discount_percent: 0,
              tax_rate_id: 0,
              const_center_id: 0,
              item_id: 0,
            })
          }
        >
          {dict.buttons.add_item}
        </Button>
      </Box>

      {/* Total Discount */}
      <Box display={"flex"} justifyContent={"end"}>
        {totalDiscountVisible ? (
          <Box>
            <AccountsSelect
              dict={dict}
              lang={lang}
              control={control}
              errors={errors}
              name={"discount.account_id"}
            />
            <Controller
              name="discount.amount"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  type="number"
                  label={dict.attributes.amount}
                  error={!!errors?.discount?.amount}
                  helperText={errors?.discount?.amount?.message}
                />
              )}
            />
          </Box>
        ) : (
          <Button
            startIcon={<AddOutlinedIcon />}
            onClick={() => setTotalDiscountVisible(true)}
          >
            {dict.attributes.total_discount}
          </Button>
        )}
      </Box>

      <Box className="flex items-center gap-10">
        <Controller
          name="notes"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.attributes.notes}
              multiline
              rows={3}
              fullWidth
            />
          )}
        />
        <Stamp dict={dict} />
      </Box>
    </Box>
  );
}
