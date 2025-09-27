import React from "react";
import { useIndex } from "@/lib/api/apiService";
import { flattenAccounts, Account } from "@/lib/utils/flattenAccounts";

export function useFlatAccounts(lang: string) {
  const { data: accounts, ...rest } = useIndex<Account>(
    "accounting/chart-of-accounts"
  );

  const flatAccounts = React.useMemo(
    () => flattenAccounts(accounts ?? [], lang),
    [accounts, lang]
  );

  return { flatAccounts, accounts, ...rest };
}
