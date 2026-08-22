import { Box, CardMedia, Typography, useTheme } from "@mui/material";
import React from "react";

export const Home = () => {
  const theme = useTheme();
  return (
    <React.Fragment>
      <Box sx={{ position: "relative", zIndex: 1 }}>
        <CardMedia
          component="img"
          src="https://dnqbinxknzxifcrzvscy.supabase.co/storage/v1/object/public/argenta/home/image/hero.webp"
          alt="hero"
          loading="lazy"
          sx={{ width: "100%", height: {xs: "calc(100svh - 55px)",  md: "calc(100svh - 65px)"}, }}
        />
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            width: "100%",
            gap: 3,
            position: "absolute",
            bottom:50
          }}
        >
          <Typography
            sx={{
              fontSize: { xs: 40, sm: 50, md: 60, lg: 70 },
              fontWeight: 800,
              lineHeight: 1,
              color: theme.palette.common.white,
            }}
          >
            Carry Your Way
          </Typography>
          <Typography
            sx={{
              fontSize: { xs: 14, sm: 16, md: 18, lg: 20 },
              color: theme.palette.common.white,
            }}
          >
            Discover bags designed to carry what matters.
          </Typography>
        </Box>
      </Box>
    </React.Fragment>
  );
};
