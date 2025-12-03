export const getTaxTypeOptions = (dict: any) => {
  return [
    { label: dict.enum.SALES, value: "SALES" },
    { label: dict.enum.PURCHASES, value: "PURCHASES" },
    { label: dict.enum.REVERSE_CHARGE, value: "REVERSE_CHARGE" },
    { label: dict.enum.OUT_OF_SCOPE, value: "OUT_OF_SCOPE" },
  ];
};
