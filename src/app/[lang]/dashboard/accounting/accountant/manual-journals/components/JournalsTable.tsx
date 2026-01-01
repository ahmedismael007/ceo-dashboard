"use client";
import React from "react";
import { useLocale } from "@/context/LocaleContext";
import {
  Button,
  Collapse,
  Dialog,
  DialogTitle,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { Box } from "@mui/system";
import TextSnippetOutlinedIcon from "@mui/icons-material/TextSnippetOutlined";

export default function JournalsTable({ data }: any) {
  const { dict } = useLocale();
  const columns = [
    {
      field: "description",
      headerName: dict.attributes.description,
    },
    {
      field: "account_name",
      headerName: dict.attributes.account_id,
    },
    {
      field: "debit_dc",
      headerName: dict.attributes.debit_dc,
    },
    {
      field: "credit_dc",
      headerName: dict.attributes.credit_dc,
    },
    {
      field: "customer_id",
      headerName: dict.attributes.customer_id,
    },
  ];
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = (value: string) => {
    setOpen(false);
  };

  React.useEffect(() => {
    console.log(data);
  }, [data]);

  return (
    <React.Fragment>
      <Button
        variant="text"
        startIcon={<TextSnippetOutlinedIcon />}
        onClick={handleClickOpen}
      >
        {dict.buttons.show_journal_line_items}
      </Button>
      <Dialog onClose={handleClose} open={open}>
        <DialogTitle>{dict.attributes.journals}</DialogTitle>
        <Table size="small">
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell key={column.field}>{column.headerName}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {data.journal_line_items.map((row: any) => (
              <TableRow key={row.id}>
                {columns.map((column) => (
                  <TableCell key={column.field}>{row[column.field]}</TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Dialog>
    </React.Fragment>
  );
}
