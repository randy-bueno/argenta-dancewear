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
import React, { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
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
  openMenu,
  activeItems,
}: HeaderMobileProps) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const pathDark = ["/"];
  const [openMenuMobile, setOpenMenuMobile] = useState(false);

  const onMenuMobile = () => {
    setOpenMenuMobile(!openMenuMobile);
  };

  const themeColor = pathDark.includes(location.pathname)
    ? theme.palette.common.white
    : theme.palette.common.black;

  const themeMenuBgColor = pathDark.includes(location.pathname)
    ? "#262627"
    : "#ffffff";

  const themeNavBgColor = pathDark.includes(location.pathname)
    ? "transparent"
    : "rgba(255, 255, 255, 0.9)";

  return (
    <React.Fragment>
      <Box
        component="nav"
        sx={{
          position: "absolute",
          width: "100%",
          top: 0,
          left: 0,
          display: { xs: "flex", md: "none" },
          backgroundColor: themeNavBgColor,
          backdropFilter: pathDark.includes(location.pathname)
            ? null
            : "saturate(180%) blur(10px)",
          zIndex: theme.zIndex.appBar,
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            flex: 1,
            justifyContent: "center",
            flexDirection: "column",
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
              <Logo sx={{ width: 42, height: 42 }} htmlColor={themeColor} />
            </Link>

            <Box sx={{ display: "flex", gap: 1 }}>
              <IconButton size="small">
                <Search htmlColor={themeColor} />
              </IconButton>
              <IconButton size="small">
                <User htmlColor={themeColor} />
              </IconButton>
              <IconButton size="small">
                <Bag htmlColor={themeColor} />
              </IconButton>
              <IconButton size="small" onClick={onMenuMobile}>
                <Bars htmlColor={themeColor} />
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
              initial={{
                opacity: 0,
                height: "0dvh",
              }}
              animate={{
                opacity: 1,
                height: "100dvh",
              }}
              exit={{
                opacity: 0,
                height: "0dvh",
              }}
              transition={{
                duration: 0.3,
                opacity: { duration: 0.25 },
                ease: "easeOut",
              }}
              sx={{
                width: "100%",
                height: "100%",
                backgroundColor: themeMenuBgColor,
                position: "fixed",
                overflow: "hidden",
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
                    gap: 2,
                    opacity: activeMenu ? 1 : 0,
                    transition: "opacity 0.6s ease",
                    borderRadius: "8px !important",
                  }}
                  onClick={closeMenu}
                >
                  <ArrowLeft
                    sx={{ width: 15, height: 15 }}
                    htmlColor={themeColor}
                  />
                  {activeMenu && (
                    <Typography sx={{ color: themeColor, fontSize: 14 }}>
                      {activeMenu.label}
                    </Typography>
                  )}
                </IconButton>
                <IconButton
                  size="small"
                  onClick={onMenuMobile}
                  sx={{ borderRadius: "100vmax" }}
                >
                  <Close htmlColor={themeColor} />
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
                      //  const active = index === activeIndex;
                      return (
                        <MotionBox key={item.key} variants={itemMenuMobile}>
                          <ButtonBase
                            onClick={() => {
                              if (!item.items) {
                                closeMenu();
                                navigate(`/${item.key}`);
                                setOpenMenuMobile(false);
                                return;
                              }
                              openMenu(index);
                            }}
                            sx={{
                              display: "flex",
                              width: "100%",
                              justifyContent: "space-between",
                              textDecoration: "none",
                              fontSize: 25,
                              fontWeight: "600 !important",
                              color: themeColor,
                              padding: "5px",
                            }}
                          >
                            {item.label}
                            {item.items && (
                              <ArrowRight htmlColor={themeColor} />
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
                      maxHeight: "95%",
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
                              color: themeColor,
                              padding: 1,
                              mb: 2,
                            }}
                          >
                            {group.items[0].title}
                            <ArrowRight
                              sx={{ width: 16, height: 16 }}
                              htmlColor={themeColor}
                            />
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
                                    fontWeight: "400 !important",
                                    justifyContent: "flex-start",
                                    color: themeColor,
                                    textDecoration: "none",
                                    fontSize: 15,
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
    </React.Fragment>
  );
};
