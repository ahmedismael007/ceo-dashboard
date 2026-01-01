import { Box } from "@mui/system";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { Typography } from "@mui/material";
import { blueGrey } from "@mui/material/colors";

export default function CompanyData({ dict }: any) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        justifyItems: "center",
        alignItems: "center",
        gap: 3,
      }}
    >
      <Box
        sx={{
          border: "1px dashed",
          borderColor: blueGrey[200],
          padding: "20px",
          cursor: "pointer",
          borderRadius: "10px",
          width: "200px",
          height: "200px",
          display: "flex",
          flexDirection: "column",
          gap: 2,
          justifyItems: "center",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CloudUploadIcon sx={{ fontSize: 80, color: blueGrey[200] }} />
        <Typography>{dict.attributes.upload_logo}</Typography>
      </Box>
      <Box className="text-center">
        <Typography>شركة شريدة</Typography>
        <Typography fontSize={"small"}>رقم التسجيل الضريبي: __</Typography>
      </Box>
    </Box>
  );
}
