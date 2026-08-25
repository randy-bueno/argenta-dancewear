import {
  Box,
  Button,
  CardMedia,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

type HeroProps = {
  image: string;
  title: string;
  subtitle: string;
  to: string;
  label: string;
};
export const Hero = ({ image, title, subtitle, to, label }: HeroProps) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        height: "100svh",
        top: 0,
      }}
    >
      <CardMedia
        component="img"
        src={image}
        loading="lazy"
        sx={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
      <Box
        sx={{
          position: "absolute",
          width: "100%",
          bottom: 0,
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: { xs: "center", md: "flex-start" },
            alignItems: { xs: "center", md: "flex-start" },
            gap: 5,
            margin: { md: 20 },
            marginBottom: { xs: 10 },
          }}
        >
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            <Typography
              sx={{
                fontSize: { xs: 40, sm: 50, md: 60, lg: 70 },
                fontWeight: 700,
                lineHeight: 1,
                textTransform: "uppercase",
                color: theme.palette.common.white,
              }}
            >
              {title}
            </Typography>
            <Typography
              sx={{
                fontSize: { xs: 14, sm: 16, md: 18, lg: 20 },
                color: theme.palette.common.white,
                textAlign: { xs: "center", md: "left" },
              }}
            >
              {subtitle}
            </Typography>
          </Box>

          <Button
            disableElevation
            size={isMobile ? "medium" : "large"}
            variant="contained"
            onClick={() => navigate(`${to}`)}
            sx={{
              fontSize: { xs: 14, md: 16 },
              backgroundColor: theme.palette.brand?.light,
              color: theme.palette.common.black,
              borderRadius: "100vmax !important",
            }}
          >
            {label}
          </Button>
        </Box>
      </Box>
    </Box>
  );
};
