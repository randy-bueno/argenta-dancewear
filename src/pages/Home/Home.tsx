import { Box, Typography } from "@mui/material";

export const Home = () => {
  return (
    <Box
      sx={{
        width: "100%",
        height: "100svh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Typography variant="h3" sx={{ fontWeight: 600 }}>
        Argenta Dancewear
      </Typography>
    </Box>
  );
};
