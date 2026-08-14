import { ThemeProvider } from "@mui/material";
import { Navigation } from "./navigation";
import { Theme } from "./helpers/Theme";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export const App = () => {
  const queryClient = new QueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={Theme}>
        <Navigation />
      </ThemeProvider>
    </QueryClientProvider>
  );
};
