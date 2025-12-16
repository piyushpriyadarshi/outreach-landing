import Box from "@mui/material/Box";

export default function Iconify({ icon, sx, ...other }: any) {
  return <Box component={icon} sx={{ ...sx }} {...other} />;
}
