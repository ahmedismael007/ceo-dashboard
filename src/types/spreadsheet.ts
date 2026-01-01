import { GridColDef } from "@mui/x-data-grid";

export type SpreadSheetProps = {
  dict: any;
  lang: string;
  title: string;
  fetchUrl: string;
  columns: GridColDef[];
};
