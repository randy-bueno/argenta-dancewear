import { AppBar, Box, Link, Toolbar, Typography } from "@mui/material";
import { useGetHeaderMenu } from "../../hooks/useHeaderMenu";
import { menuItems } from "../../helpers/Const";
import { Link as RouterLink } from "react-router-dom";

export const Home = () => {
  const { data, isLoading } = useGetHeaderMenu({
    handles: [
      "women-shoes",
      "women-dancewear",
      "women-tights",
      "women-collections",
    ],
    country: "US",
    language: "EN",
  });

  const itemsWomen = data?.filter((item) =>
    menuItems.some((d) => d.key === item.handle.split("-")[0]),
  );

  return (
    <>
      <AppBar elevation={0} sx={{ backgroundColor: "transparent" }}>
        <Toolbar sx={{ display: "flex", justifyContent: "center" }}>
          <Box
            component="ul"
            sx={{ display: "flex", gap: 5, listStyle: "none", padding: 0 }}
          >
            {menuItems.map((m) => (
              <Box component="li" key={m.key}>
                <Link component={RouterLink} to={`${m.key}`} sx={{ color: "black", textTransform: "uppercase", fontSize: 15, fontWeight: 500, textDecoration: "none" }}>
                  {m.label}
                </Link>
              </Box>
            ))}
          </Box>
        </Toolbar>
      </AppBar>

      <Box sx={{ display: "flex", gap: 10, marginTop: 40 }}>
        {itemsWomen?.map((w) => (
          <Box
            key={w.id}
            sx={{ display: "flex", flexDirection: "column", gap: 4 }}
          >
            <Link sx={{color: "red"}} component={RouterLink} to={`/${w.items[0].resource?.handle}`}>{w.items[0].title}</Link>
            {w.items.slice(1).map((i) => (
              <Box key={i.id}>
                <Link
                  component={RouterLink}
                  to={i.resource?.handle ?? ""}
                  sx={{ color: "black", textDecoration: "none" }}
                >
                  {i.title}
                </Link>
              </Box>
            ))}
          </Box>
        ))}
      </Box>
    </>
  );
};
