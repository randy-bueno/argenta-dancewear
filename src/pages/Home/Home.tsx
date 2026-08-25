import { Box, Button, CardMedia, Typography, useTheme } from "@mui/material";
import React from "react";

export const Home = () => {
  const theme = useTheme();
  return (
    <React.Fragment>
      <Box sx={{ position: "absolute", width: "100%", top: 0, zIndex: 1 }}>
        <Box sx={{ position: "relative" }}>
          <CardMedia
            component="img"
            src="https://dnqbinxknzxifcrzvscy.supabase.co/storage/v1/object/public/argenta/home/image/hero.jpg"
            alt="hero"
            loading="lazy"
            sx={{ width: "100%", height: "100svh" }}
          />
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-start",
              alignItems: "flex-start",
              gap: 5,
              position: "absolute",
              bottom: { xs: 30, md: 60 },
              left: { xs: 30, md: 60 },
            }}
          >
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Typography
                sx={{
                  fontSize: { xs: 45, sm: 55, md: 65, lg: 70 },
                  fontWeight: 700,
                  lineHeight: 1,
                  textTransform: "uppercase",
                  color: theme.palette.common.white,
                }}
              >
                Made to Move
              </Typography>
              <Typography
                sx={{
                  fontSize: { xs: 14, sm: 16, md: 18, lg: 20 },
                  color: theme.palette.common.white,
                }}
              >
                Designed for wherever life takes you.
              </Typography>
            </Box>

            <Button
              size="large"
              variant="contained"
              sx={{
                fontSize: 16,
                backgroundColor: theme.palette.brand?.light,
                color: theme.palette.common.black,
                borderRadius: "100vmax !important",
              }}
            >
              Discover Argenta
            </Button>
          </Box>
        </Box>
      </Box>
    </React.Fragment>
  );
};
