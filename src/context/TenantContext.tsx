import { TenantFormValues } from "@/schemas/tenantSchema";
import { createContext, useContext, ReactNode, useState } from "react";

interface TenantContextProps {
  tenant: TenantFormValues | null;
  setTenant: (tenant: TenantFormValues) => void;
}

const TenantContext = createContext<TenantContextProps | undefined>(undefined);

export const TenantProvider = ({ children }: { children: ReactNode }) => {
  const [tenant, setTenant] = useState<TenantFormValues | null>(null);

  return (
    <TenantContext.Provider value={{ tenant, setTenant }}>
      {children}
    </TenantContext.Provider>
  );
};

export const useTenant = () => {
  const context = useContext(TenantContext);
  if (!context) throw new Error("useTenant must be used within TenantProvider");
  return context;
};
