"use client";
import Surface from "@/components/Surface";
import { useIndex } from "@/lib/api/apiService";
import { Skeleton, Typography } from "@mui/material";
import React from "react";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";

const BankAccounts = ({ dict, lang }: { dict: any; lang: string }) => {
  const {
    data: bankAccounts,
    isLoading,
    error,
  } = useIndex("accounting/bank-accounts");
  return (
    <div>
      {isLoading ? (
        <div className="grid grid-cols-1  gap-10">
          {[...Array(12)].map((_, idx) => (
            <Surface key={idx}>
              <div className="flex items-center gap-4">
                {/* Icon skeleton */}
                <Skeleton variant="rounded" width={80} height={80} />

                {/* Text lines */}
                <div className="w-full flex flex-col  gap-2">
                  <Skeleton variant="text" width="60%" height={20} />
                  <Skeleton variant="text" width="40%" height={20} />
                  <Skeleton variant="text" width="60%" height={20} />
                  <Skeleton variant="text" width="40%" height={20} />
                </div>
              </div>
            </Surface>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-10">
          {bankAccounts.map((b: any) => (
            <Surface key={b.id}>
              <div className="flex justify-between">
                <div className="flex gap-5">
                  <div className="w-15 h-15 rounded-xl flex justify-center items-center bg-green-100">
                    <AccountBalanceIcon fontSize="large" color="primary" />
                  </div>

                  <div>
                    <Typography variant="h5">{b.name_ar}</Typography>
                    <p>{b.account.name[lang]}</p>
                  </div>
                </div>

                <div></div>
              </div>
            </Surface>
          ))}
        </div>
      )}
    </div>
  );
};

export default BankAccounts;
