"use client";
import BranchForm from "../forms/BranchForm";
import { getDictionary } from "@/lib/utils/clientDictionaries";
import { useParams, useRouter } from "next/navigation";
import { SupportedLocales } from "@/types/globals";
import React from "react";
import { Typography, Container, Paper } from "@mui/material";

const CreateBranchPage = () => {
  const params = useParams();
  const router = useRouter();
  const lang = params.lang as SupportedLocales;
  const [dict, setDict] = React.useState<any>(null);

  React.useEffect(() => {
    getDictionary(lang).then(setDict);
  }, [lang]);

  if (!dict) return <div>Loading...</div>;

  const handleSaved = () => {
    router.push(`/${lang}/dashboard/branches`);
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 4 }}>
        <Typography variant="h4" gutterBottom>
          {dict.branches?.add_branch || "Add New Branch"}
        </Typography>
        
        <BranchForm
          dict={dict}
          lang={lang}
          onSaved={handleSaved}
        />
      </Paper>
    </Container>
  );
};

export default CreateBranchPage;
