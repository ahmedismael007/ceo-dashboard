export type Column = {
  tasks: any;
  key: string;
  title: string;
  formatter?: string;
};

export type TableProps = {
  dict: any;
  lang: string;
  path: string;
  title: string;
  columns: Column[];
};
