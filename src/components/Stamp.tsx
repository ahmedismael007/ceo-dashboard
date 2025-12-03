import { Box } from "@mui/system";
import ApprovalIcon from "@mui/icons-material/Approval";
import { Typography } from "@mui/material";
import { blueGrey } from "@mui/material/colors";

export default function Stamp({ dict }: any) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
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
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          gap: 2,
        }}
      >
        <ApprovalIcon sx={{ fontSize: 50, color: blueGrey[200] }} />
        <Typography fontSize={"small"}>
          {dict.attributes.upload_stamp}
        </Typography>
      </Box>
    </Box>
  );
}
