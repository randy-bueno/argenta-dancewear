import type { IMenuItems } from "../../interfaces/Menu";
import type { Menu } from "../../interfaces/Shopify";
import { Box, Link, Toolbar, Typography, useTheme } from "@mui/material";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { ArrowDown, ArrowRight, Bag, Logo, Search, User } from "../../icons";
import { AnimatePresence, motion, type Variants } from "motion/react";

type HeaderDesktopProps = {
  activeMenu: IMenuItems | null;
  closeMenu: () => void;
  menuItems: IMenuItems[];
  activeIndex: number | null;
  openMenu: (nextIndex: number) => void;
  activeItems: Menu[];
  direction: number;
};

const pageVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 45 : -45,
    opacity: 0,
  }),

  center: {
    x: 0,
    opacity: 1,
    transition: {
      x: {
        type: "spring",
        stiffness: 420,
        damping: 37,
        mass: 0.76,
      },
      opacity: {
        duration: 0.16,
        ease: "easeOut",
      },
    },
  },

  exit: (direction: number) => ({
    x: direction > 0 ? -45 : 45,
    opacity: 0,
    transition: {
      x: {
        type: "spring",
        stiffness: 500,
        damping: 42,
        mass: 0.7,
      },
      opacity: {
        duration: 0.12,
        ease: "easeIn",
      },
    },
  }),
};

const columnsContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.18,
      staggerChildren: 0.055,
    },
  },
};

const columnVariants: Variants = {
  hidden: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 10 : -10,
  }),
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.26,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const MotionBox = motion.create(Box);

export const HeaderDesktop = ({
  activeMenu,
  closeMenu,
  menuItems,
  activeIndex,
  openMenu,
  activeItems,
  direction,
}: HeaderDesktopProps) => {
  const theme = useTheme();
  const location = useLocation();
  const pathDark = ["/"];
  const maxWidth = 1200;
  const isOpen = activeMenu && activeIndex !== null && activeItems.length > 0;

  const themeColor = pathDark.includes(location.pathname)
    ? theme.palette.common.white
    : theme.palette.common.black;

  const themeMenuBgColor = pathDark.includes(location.pathname)
    ? "#262627"
    : "#ffffff";

  const themeBackdrop = pathDark.includes(location.pathname)
    ? "rgba(0, 0, 0, 0.5)"
    : "rgba(255, 255, 255, 0.5)";

  const themeNavBgColor = pathDark.includes(location.pathname)
    ? "transparent"
    : "rgba(255, 255, 255, 0.9)";
  return (
    <Box
      component="nav"
      onMouseLeave={closeMenu}
      sx={{
        position: "absolute",
        width: "100%",
        top: 0,
        left: 0,
        display: { xs: "none", md: "flex" },
        justifyContent: "center",
        backgroundColor: "transparent !important",
        alignItems: "center",
        zIndex: theme.zIndex.appBar,
      }}
    >
      <Toolbar
        sx={{
          display: { xs: "none", md: "flex" },
          justifyContent: "center",
          backgroundColor: `${themeNavBgColor} !important`,
          backdropFilter: pathDark.includes(location.pathname)
            ? null
            : "saturate(180%) blur(8px)",
          width: "100%",
          height: 65,
          zIndex: theme.zIndex.appBar,
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            maxWidth: maxWidth,
            width: "100%",
          }}
        >
          <Box sx={{ flex: 1, maxWidth: 120 }}>
            <Link component={RouterLink} to="/">
              <Logo sx={{ width: 50, height: 50 }} htmlColor={themeColor} />
            </Link>
          </Box>

          <Box
            component="ul"
            sx={{
              position: "relative",
              zIndex: 20,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 3,
              maxWidth: 650,
              width: "100%",
              listStyle: "none",
              p: 0,
              m: 0,
              height: 50,
            }}
          >
            {menuItems.map((item, index) => {
              const active = index === activeIndex;
              return (
                <Box component="li" key={item.key}>
                  <Link
                    component={RouterLink}
                    to={`${item.key}`}
                    onMouseEnter={() => openMenu(index)}
                    onFocus={() => openMenu(index)}
                    sx={{
                      position: "relative",
                      display: "flex",
                      alignItems: "center",
                      height: 35,
                      textDecoration: "none",
                      color: themeColor,
                      fontSize: 13,
                      fontWeight: 500,
                      textTransform: "uppercase",
                      transition: "all 180ms ease",
                    }}
                  >
                    {item.label}

                    <Box
                      sx={{
                        display: item.items == true ? "flex" : "none",
                        position: "relative",
                        right: -3,
                        transform: `rotate(${active ? `180deg` : `0deg`})`,
                        transition: "transform 180ms ease",
                      }}
                    >
                      <ArrowDown
                        sx={{ width: 14, height: 14 }}
                        htmlColor={themeColor}
                      />
                    </Box>

                    {active && (
                      <MotionBox
                        layoutId="menu-inidicador"
                        sx={{
                          position: "absolute",
                          height: "2px",
                          left: 0,
                          right: 0,
                          bottom: 0,
                          bgcolor: themeColor,
                          borderRadius: "100vmax",
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 35,
                        }}
                      />
                    )}
                  </Link>
                </Box>
              );
            })}
          </Box>

          <Box
            sx={{
              display: "flex",
              gap: 3,
              alignItems: "center",
              justifyContent: "flex-end",
              width: 120,
              height: 50,
            }}
          >
            <Search htmlColor={themeColor} />
            <User htmlColor={themeColor} />
            <Bag htmlColor={themeColor} />
          </Box>
        </Box>
      </Toolbar>

      <AnimatePresence mode="sync">
        {isOpen && (
          <MotionBox
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseMove={(e) => {
              if (e.target === e.currentTarget) {
                closeMenu();
              }
            }}
            transition={{
              opacity: {
                ease: "easeInOut",
              },
            }}
            sx={{
              width: "100%",
              height: "100svh",
              position: "absolute",
              top: 0,
              backgroundColor: themeBackdrop,
              backdropFilter: "saturate(180%) blur(15px)",
            }}
          >
            <MotionBox
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{
                height: {
                  duration: 0.4,
                  ease: [0.22, 1, 0.36, 1],
                },
                opacity: { duration: 0.3, ease: "easeOut" },
              }}
              sx={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                zIndex: 10,
                overflow: "hidden",
              }}
            >
              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                  height: 590,
                  overflow: "hidden",
                  backgroundColor: themeMenuBgColor,
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    overflow: "hidden",
                  }}
                >
                  <AnimatePresence
                    initial={false}
                    custom={direction}
                    mode="popLayout"
                  >
                    <MotionBox
                      key={activeIndex}
                      custom={direction}
                      variants={pageVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        position: "absolute",
                        inset: 0,
                        top: 90,
                      }}
                    >
                      <MotionBox
                        custom={direction}
                        variants={columnsContainer}
                        initial="hidden"
                        animate="visible"
                        sx={{
                          width: "100%",
                          height: "100%",
                          maxWidth: maxWidth,
                          display: "flex",
                          justifyContent: "center",
                          marginInline: 3,
                        }}
                      >
                        {activeItems.map((group) => {
                          const titleItem = group.items[0];
                          if (!titleItem) return null;
                          return (
                            <MotionBox
                              key={group.id}
                              custom={direction}
                              variants={columnVariants}
                              sx={{
                                minWidth: 0,
                                flex: 1,
                                display: "flex",
                                justifyContent: "space-between",
                              }}
                            >
                              <Box>
                                <Link
                                  component={RouterLink}
                                  to={`/collections/${titleItem.resource?.handle ?? "#"}`}
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1,
                                    mb: 4,
                                    color: themeColor,
                                    textTransform: "uppercase",
                                    textDecoration: "none",
                                    fontSize: 15,
                                    fontWeight: 600,
                                    transition: "opacity 0.15s ease",
                                    "&:hover": {
                                      opacity: 0.6,
                                    },
                                  }}
                                >
                                  {titleItem.title}
                                  <ArrowRight
                                    sx={{ width: 13, height: 13, opacity: 0.8 }}
                                    htmlColor={themeColor}
                                  />
                                </Link>

                                <Box
                                  sx={{
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 3,
                                  }}
                                >
                                  {group.items.slice(1).map((item) => (
                                    <Link
                                      key={item.id}
                                      component={RouterLink}
                                      to={`/collections/${item.resource?.handle ?? "#"}`}
                                      sx={{
                                        position: "relative",
                                        color: themeColor,
                                        fontSize: 14,
                                        opacity: 0.8,
                                        fontWeight: 400,
                                        lineHeight: 1.2,
                                        textDecoration: "none",
                                        transition: "opacity 0.2s ease",
                                        "&:hover": {
                                          opacity: 0.6,
                                        },
                                      }}
                                    >
                                      {item.title}
                                    </Link>
                                  ))}
                                </Box>
                              </Box>
                            </MotionBox>
                          );
                        })}

                        <MotionBox
                          sx={{
                            display: activeMenu.image?.img ? "flex" : "none",
                            position: "relative",
                            width: 350,
                            height: 468,
                          }}
                        >
                          <img
                            style={{
                              width: "100%",
                              height: "100%",
                              borderRadius: 15,
                            }}
                            loading="lazy"
                            src={activeMenu.image?.img}
                            alt="dd"
                          />
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "flex-start",
                              gap: 2,
                              position: "absolute",
                              bottom: 20,
                              left: 20,
                            }}
                          >
                            <Box>
                              <Typography
                                sx={{
                                  color: theme.palette.common.white,
                                  fontSize: 20,
                                }}
                              >
                                {activeMenu.image?.title}
                              </Typography>
                              <Typography
                                sx={{
                                  color: theme.palette.customColor?.dark,
                                  fontSize: 12,
                                  fontWeight: 300,
                                  maxWidth: 200,
                                }}
                              >
                                {activeMenu.image?.description}
                              </Typography>
                            </Box>
                            <Link
                              component={RouterLink}
                              variant="button"
                              to=""
                              sx={{
                                fontSize: 12,
                                padding: "8px 10px",
                                fontWeight: 400,
                                textDecoration: "none",
                                boxShadow: `0px 0px 0px 1px ${theme.palette.common.white}`,
                                borderRadius: 1,
                                color: theme.palette.common.white,
                              }}
                            >
                              {activeMenu.image?.label}
                            </Link>
                          </Box>
                        </MotionBox>
                      </MotionBox>
                    </MotionBox>
                  </AnimatePresence>
                </Box>
              </Box>
            </MotionBox>
          </MotionBox>
        )}
      </AnimatePresence>
    </Box>
  );
};
