import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

type QueryType = "up" | "down" | "between" | "only";
type BreakpointKey = "xs" | "sm" | "md" | "lg" | "xl";

export default function useResponsive(
  query: QueryType,
  key: BreakpointKey,
  start?: BreakpointKey,
  end?: BreakpointKey
): boolean | null {
  const theme = useTheme();

  const mediaUp = useMediaQuery(theme.breakpoints.up(key));
  const mediaDown = useMediaQuery(theme.breakpoints.down(key));
  const mediaBetween = useMediaQuery(
    theme.breakpoints.between(start || "xs", end || "xl")
  );
  const mediaOnly = useMediaQuery(theme.breakpoints.only(key));

  switch (query) {
    case "up":
      return mediaUp;
    case "down":
      return mediaDown;
    case "between":
      return mediaBetween;
    case "only":
      return mediaOnly;
    default:
      return null;
  }
}
