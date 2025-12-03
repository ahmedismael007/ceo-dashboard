export const getActivityOptions = (dict: any) => {
  return [
    { label: dict.enum.cash, value: "CASH" },
    { label: dict.enum.operating, value: "OPERATING" },
    { label: dict.enum.financing, value: "FINANCING" },
    { label: dict.enum.investing, value: "INVESTING" },
  ];
};
