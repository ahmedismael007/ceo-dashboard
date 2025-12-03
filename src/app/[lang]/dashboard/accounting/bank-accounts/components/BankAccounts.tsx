"use client";
import { useIndex } from "@/lib/api/apiService";
import { Card, Skeleton, Typography } from "@mui/material";
import React from "react";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import { bgcolor, Box } from "@mui/system";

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
            <Card key={idx}>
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
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {bankAccounts.map((b: any) => (
            <Card key={b.id} sx={{ p: 5 }}>
              <div className="flex justify-between">
                <div className="flex gap-5">
                  <Box
                    sx={{ bgcolor: "background.default" }}
                    className="p-5  rounded-xl flex justify-center items-center  "
                  >
                    <AccountBalanceIcon
                      sx={{ fontSize: 100 }}
                      color="primary"
                    />
                  </Box>

                  <div>
                    <Typography variant="h5" sx={{ mb: 2 }}>
                      {b.name?.[lang]}
                    </Typography>
                    <Typography color="text.secondary">
                      {b.account.name?.[lang]}
                    </Typography>
                  </div>
                </div>

                <div></div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default BankAccounts;
