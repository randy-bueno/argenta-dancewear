import { ThemeProvider } from "@mui/material";
import { Navigation } from "./navigation";
import { Theme } from "./helpers/Theme";

export const App = () => {
  return (
    <ThemeProvider theme={Theme}>
      <Navigation />
    </ThemeProvider>
  );
};
