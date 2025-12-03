import { getQuoteSchema } from "@/schemas/quoteSchema";
import { getCostCenterSchema } from "./costCenterSchema";
import { getBranchSchema } from "./branchSchema";
import { getProjectSchema } from "./projectSchema";
import { getFixedAssetSchema } from "./fixedAssetSchema";
import { getCustomerSchema } from "./customerSchema";
import { getAccountSchema } from "./accountSchema";
import { getTaxSchema } from "./taxSchema";

export const schemaMap: Record<string, (dict: any, lang?: string) => any> = {
  quote: getQuoteSchema,
  costCenter: getCostCenterSchema,
  branch: getBranchSchema,
  project: getProjectSchema,
  fixedAsset: getFixedAssetSchema,
  customer: getCustomerSchema,
  account: getAccountSchema,
  tax: getTaxSchema,
};
