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
import { useGetHeaderMenu } from "../../hooks/useHeaderMenu";
import { menuItems } from "../../helpers/Const";
import { Link as RouterLink } from "react-router-dom";
import { AnimatePresence, motion, type Variants } from "motion/react";
import React, { useCallback, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Bag,
  Bars,
  Logo,
  Search,
  User,
} from "../../icons";
import { Close } from "../../icons/Close";
import { ArrowLeft } from "../../icons/ArrowLeft";

const MotionBox = motion.create(Box);

const pageVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 34 : -34,
    opacity: 0,
    filter: "blur(2px)",
  }),

  center: {
    x: 0,
    opacity: 1,
    filter: "blur(0px)",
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
      filter: {
        duration: 0.14,
      },
    },
  },

  exit: (direction: number) => ({
    x: direction > 0 ? -34 : 34,
    opacity: 0,
    filter: "blur(2px)",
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
      filter: {
        duration: 0.1,
      },
    },
  }),
};

const columnsContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.055,
      staggerChildren: 0.045,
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

export const Home = () => {
  const theme = useTheme();
  const { data } = useGetHeaderMenu({
    handles: [
      "women-shoes",
      "women-dancewear",
      "women-ballroom",
      "women-tights",
      "women-collections",
      "men-shoes",
      "men-dancewear",
      "men-tights",
      "men-collections",
      "children-shoes",
      "children-dancewear",
      "children-ballroom",
      "children-tights",
      "children-collections",
      "accessories",
    ],
    country: "US",
    language: "EN",
  });

  // const navigate = useNavigate();
  const [openMenuMobile, setOpenMenuMobile] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState(1);
  const activeMenu = activeIndex !== null ? menuItems[activeIndex] : null;

  const onMenuMobile = () => {
    setOpenMenuMobile(!openMenuMobile);
  };

  const activeItems =
    activeMenu && data
      ? data.filter((item) => item.handle.split("-")[0] === activeMenu.key)
      : [];

  const openMenu = useCallback(
    (nextIndex: number) => {
      if (activeIndex === null) {
        setDirection(1);
        setActiveIndex(nextIndex);
        return;
      }
      if (nextIndex === activeIndex) return;
      setDirection(nextIndex > activeIndex ? 1 : -1);
      setActiveIndex(nextIndex);
    },
    [activeIndex],
  );

  const closeMenu = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const maxWidth = 1200;

  return (
    <React.Fragment>
      <Box
        sx={{
          width: "100%",
          display: "flex",
          position: "relative",
          height: 35,
          zIndex: 999,
          justifyContent: "center",
          backgroundColor: theme.palette.secondary.main,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1,
            maxWidth: maxWidth,
            width: "100%",
            marginInline: 3,
          }}
        >
          <Typography color="success" variant="caption">
            Randy
          </Typography>
          <Typography color="success" variant="caption">
            Bueno
          </Typography>
        </Box>
      </Box>
      {/* MOBILE MENU */}
      <Box
        component="nav"
        sx={{
          display: { xs: "flex", md: "none" },
          position: "sticky",
          top: 0,
          backgroundColor: "transparent",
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
                            <ArrowRight sx={{width: 15, height: 15}}/>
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
                              <Box component="li">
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

      {/* DESKTOP MENU  */}
      <Box
        component="nav"
        onMouseLeave={closeMenu}
        sx={{
          position: "sticky",
          top: 0,
          left: 0,
          display: { xs: "none", md: "flex" },
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Toolbar
          sx={{
            display: { xs: "none", md: "flex" },
            justifyContent: "center",
            backgroundColor: "rgba(255, 255, 255, 0.9)",
            backdropFilter: "saturate(100%) blur(5px)",
            width: "100%",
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
                <Logo sx={{ width: 50, height: 50 }} />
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
                        color: item.color,
                        fontSize: 13,
                        fontWeight: 500,
                        textTransform: "uppercase",
                        transition: "opacity 180ms ease",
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
                        <ArrowDown sx={{ width: 14, height: 14 }} />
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
                            bgcolor: "black",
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
              <Search />
              <User />
              <Bag />
            </Box>
          </Box>
        </Toolbar>

        <AnimatePresence mode="sync">
          {activeMenu && activeIndex !== null && activeItems.length > 0 && (
            <MotionBox
              initial={{ opacity: 1, height: 0 }}
              animate={{ opacity: 1, height: 500 }}
              exit={{ opacity: 0, height: 0 }}
              transition={{
                height: {
                  type: "spring",
                  stiffness: 420,
                  damping: 38,
                  mass: 0.82,
                },
                opacity: { duration: 0.3 },
              }}
              sx={{
                position: "absolute",
                top: 64,
                left: 0,
                right: 0,
                zIndex: 10,
                overflow: "hidden",
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    width: "100%",
                    height: 500,
                    overflow: "hidden",
                    backgroundColor: "rgba(255, 255, 255, 0.9)",
                    backdropFilter: "saturate(180%) blur(15px)",
                    boxShadow: `inset 0 1px 0 0 ${theme.palette.customColor?.dark}`,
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
                          paddingBlock: 4,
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
                                      color: "black",
                                      textTransform: "uppercase",
                                      textDecoration: "none",
                                      fontSize: 13,
                                      fontWeight: 600,
                                    }}
                                  >
                                    {titleItem.title}
                                    <ArrowRight
                                      sx={{ width: 13, height: 13 }}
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
                                          color: "#252525",
                                          fontSize: 14,
                                          fontWeight: 400,
                                          lineHeight: 1.2,
                                          textDecoration: "none",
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
                            }}
                          >
                            <img
                              style={{
                                width: 350,
                                height: 468,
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
              </Box>
            </MotionBox>
          )}
        </AnimatePresence>
      </Box>

      <Typography variant="h2">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur
        accusantium dolore ipsa impedit iste, eius voluptates unde laborum optio
        neque, praesentium atque rem non. Quod quae expedita optio eaque ipsam!
      </Typography>
    </React.Fragment>
  );
};
