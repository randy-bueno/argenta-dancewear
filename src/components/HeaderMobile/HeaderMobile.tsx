import {
  Box,
  ButtonBase,
  GlobalStyles,
  IconButton,
  Link,
  Toolbar,
  Typography,
  useTheme,
} from "@mui/material";
import { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { ArrowRight, Bag, Bars, Logo, Search, User } from "../../icons";
import { AnimatePresence } from "motion/react";
import { motion, type Variants } from "framer-motion";
import { ArrowLeft } from "../../icons/ArrowLeft";
import { Close } from "../../icons/Close";
import type { IMenuItems } from "../../interfaces/Menu";
import type { Menu } from "../../interfaces/Shopify";

type HeaderMobileProps = {
  activeMenu: IMenuItems | null;
  closeMenu: () => void;
  menuItems: IMenuItems[];
  activeIndex: number | null;
  openMenu: (nextIndex: number) => void;
  activeItems: Menu[];
};

const MotionBox = motion.create(Box);

const containerMenuMobile: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.03,
    },
  },

  exit: {
    transition: {
      staggerChildren: 0.03,
      staggerDirection: -1,
    },
  },
};

const itemMenuMobile: Variants = {
  initial: {
    opacity: 0,
    y: 0,
    visibility: "hidden",
  },
  animate: {
    opacity: 1,
    y: 8,
    visibility: "visible",
    transition: {
      duration: 0.25,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    y: 0,
    visibility: "hidden",
    transition: {
      duration: 0.3,
      ease: "easeIn",
    },
  },
};

export const HeaderMobile = ({
  activeMenu,
  closeMenu,
  menuItems,
  activeIndex,
  openMenu,
  activeItems,
}: HeaderMobileProps) => {
  const theme = useTheme();
  const [openMenuMobile, setOpenMenuMobile] = useState(false);

  const onMenuMobile = () => {
    setOpenMenuMobile(!openMenuMobile);
  };

  return (
    <Box>
      <Box
        component="nav"
        sx={{
          display: { xs: "flex", md: "none" },
          position: "sticky",
          top: 0,
          backgroundColor: "transparent",
          zIndex: theme.zIndex.appBar,
          height: 55,
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            flex: 1,
            justifyContent: "center",
            flexDirection: "column",
            backgroundColor: "rgba(255, 255, 255, 0.9)",
            backdropFilter: "saturate(100%) blur(5px)",
          }}
        >
          <Box
            sx={{
              display: "flex",
              width: "100%",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Link component={RouterLink} to="/">
              <Logo sx={{ width: 40, height: 40 }} />
            </Link>

            <Box sx={{ display: "flex", gap: 1 }}>
              <IconButton size="small">
                <Search />
              </IconButton>
              <IconButton size="small">
                <User />
              </IconButton>
              <IconButton size="small">
                <Bag />
              </IconButton>
              <IconButton size="small" onClick={onMenuMobile}>
                <Bars />
              </IconButton>
            </Box>
          </Box>
        </Toolbar>
      </Box>

      <AnimatePresence mode="wait">
        {openMenuMobile && (
          <>
            <MotionBox
              key="mobile-menu"
              initial={{ opacity: 0, visibility: "hidden", height: "0%" }}
              animate={{ opacity: 1, visibility: "visible", height: "100%" }}
              exit={{ opacity: 0, visibility: "hidden", height: "0%" }}
              transition={{
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              sx={{
                width: "100%",
                height: "100%",
                backgroundColor: theme.palette.common.white,
                position: "fixed",
                top: 0,
                zIndex: (theme) => theme.zIndex.drawer + 1,
              }}
            >
              <GlobalStyles
                styles={{
                  body: { overflow: "hidden" },
                }}
              />

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: 2,
                }}
              >
                <IconButton
                  size="small"
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    opacity: activeMenu ? 1 : 0,
                    transition: "opacity 0.6s ease",
                    borderRadius: "8px !important",
                  }}
                  onClick={closeMenu}
                >
                  <ArrowLeft sx={{ width: 20, height: 20 }} />
                  {activeMenu && (
                    <Typography sx={{ color: theme.palette.secondary.main }}>
                      {activeMenu.label}
                    </Typography>
                  )}
                </IconButton>
                <IconButton size="small" onClick={onMenuMobile}>
                  <Close />
                </IconButton>
              </Box>

              <AnimatePresence mode="wait">
                {!activeMenu ? (
                  <MotionBox
                    key="main-menu"
                    variants={containerMenuMobile}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    sx={{
                      p: 5,
                      display: "flex",
                      flexDirection: "column",
                      gap: 4,
                    }}
                  >
                    {menuItems.map((item, index) => {
                      const active = index === activeIndex;
                      return (
                        <MotionBox key={item.key} variants={itemMenuMobile}>
                          <ButtonBase
                            onClick={() => {
                              openMenu(index);
                            }}
                            sx={{
                              display: "flex",
                              width: "100%",
                              justifyContent: "space-between",
                              textDecoration: "none",
                              fontSize: 25,
                              fontWeight: 600,
                              color: theme.palette.secondary.main,
                              padding: "5px",
                            }}
                          >
                            {item.label}
                            {item.items && (
                              <ArrowRight
                                htmlColor={
                                  active ? "red" : theme.palette.secondary.main
                                }
                              />
                            )}
                          </ButtonBase>
                        </MotionBox>
                      );
                    })}
                  </MotionBox>
                ) : (
                  <MotionBox
                    key="active-menu-item"
                    variants={containerMenuMobile}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    sx={{
                      padding: "5px 15px",
                      display: "flex",
                      flexDirection: "column",
                      gap: 4,
                      maxHeight: "90%",
                      overflow: "auto",
                    }}
                  >
                    {activeItems.map((group) => {
                      return (
                        <MotionBox key={group.id} variants={itemMenuMobile}>
                          <ButtonBase
                            sx={{
                              display: "flex",
                              justifyContent: "flex-start",
                              alignItems: "center",
                              gap: 1,
                              width: "100%",
                              textDecoration: "none",
                              fontSize: 23,
                              fontWeight: 600,
                              color: theme.palette.secondary.main,
                              padding: 1,
                              mb: 2,
                            }}
                          >
                            {group.items[0].title}
                            <ArrowRight sx={{ width: 15, height: 15 }} />
                          </ButtonBase>

                          <Box
                            component="ul"
                            sx={{
                              display: "flex",
                              width: "100%",
                              listStyle: "none",
                              flexDirection: "column",
                              gap: 2,
                              p: 0,
                              m: 0,
                            }}
                          >
                            {group.items.slice(1).map((g) => (
                              <Box component="li" key={g.id}>
                                <ButtonBase
                                  sx={{
                                    width: "100%",
                                    display: "flex",
                                    fontWeight: "500 !important",
                                    justifyContent: "flex-start",
                                    color: theme.palette.secondary[500],
                                    textDecoration: "none",
                                    padding: 2,
                                  }}
                                >
                                  {g.title}
                                </ButtonBase>
                              </Box>
                            ))}
                          </Box>
                        </MotionBox>
                      );
                    })}
                  </MotionBox>
                )}
              </AnimatePresence>
            </MotionBox>
          </>
        )}
      </AnimatePresence>
    </Box>
  );
};
