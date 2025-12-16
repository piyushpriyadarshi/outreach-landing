import { forwardRef, ElementType } from "react";
import Box, { BoxProps } from "@mui/material/Box";

interface IconifyProps extends BoxProps {
  icon: ElementType;
  width?: number;
}

const Iconify = forwardRef<HTMLSpanElement, IconifyProps>(
  ({ icon: IconComponent, width = 20, sx, ...other }, ref) => (
    <Box
      ref={ref}
      component="span"
      className="component-iconify"
      sx={{ width, height: width, display: "inline-flex", ...sx }}
      {...other}
    >
      <IconComponent style={{ width: "100%", height: "100%" }} />
    </Box>
  )
);

Iconify.displayName = "Iconify";
export default Iconify;
