import { Typography, useTheme } from "@mui/material";

export const Store = () => {
  const theme = useTheme();
  return (
 
      <Typography
        sx={{
          fontSize: 70,
          fontWeight: 700,
          lineHeight: 1,
          textTransform: "uppercase",
          color: theme.palette.common.black,
        }}
      >
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium itaque voluptatum quo, perspiciatis ad libero sint deleniti obcaecati possimus sequi maxime natus hic atque non cupiditate necessitatibus ipsa temporibus vel.
      </Typography>
 
  );
};
