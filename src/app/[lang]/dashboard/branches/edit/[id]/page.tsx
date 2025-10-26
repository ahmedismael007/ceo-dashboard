"use client";
import BranchForm from "../../forms/BranchForm";
import { getDictionary } from "@/lib/utils/clientDictionaries";
import { show } from "@/lib/api/apiService";
import { useParams, useRouter } from "next/navigation";
import { SupportedLocales } from "@/types/globals";
import React from "react";
import { Typography, Container, Paper, Skeleton } from "@mui/material";

const EditBranchPage = () => {
  const params = useParams();
  const router = useRouter();
  const lang = params.lang as SupportedLocales;
  const id = params.id as string;
  
  const [dict, setDict] = React.useState<any>(null);
  const [branch, setBranch] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    getDictionary(lang).then(setDict);
  }, [lang]);

  React.useEffect(() => {
    if (id) {
      show("branches", id)
        .then((response) => {
          setBranch(response.data);
          setLoading(false);
        })
        .catch((error) => {
          console.error("Error fetching branch:", error);
          setLoading(false);
        });
    }
  }, [id]);

  if (!dict || loading) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Paper elevation={3} sx={{ p: 4, borderRadius: 4 }}>
          <Skeleton variant="text" width="40%" height={40} sx={{ mb: 3 }} />
          <Skeleton variant="rectangular" width="100%" height={400} />
        </Paper>
      </Container>
    );
  }

  const handleSaved = () => {
    router.push(`/${lang}/dashboard/branches`);
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 4 }}>
        <Typography variant="h4" gutterBottom>
          {dict.branches?.edit_branch || "Edit Branch"}
        </Typography>
        
        <BranchForm
          dict={dict}
          lang={lang}
          branch={branch}
          onSaved={handleSaved}
        />
      </Paper>
    </Container>
  );
};

export default EditBranchPage;
