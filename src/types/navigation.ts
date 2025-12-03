export interface AppRoute {
  id: number | string;
  title: string;
  icon?: React.ReactNode;
  path?: string;
  categories?: AppRoute[];
  children?: AppRoute[];
}
