import { AppBar, Box, Link, Toolbar } from "@mui/material";
import { useGetHeaderMenu } from "../../hooks/useHeaderMenu";
import { menuItems } from "../../helpers/Const";
import { Link as RouterLink } from "react-router-dom";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { useCallback, useState } from "react";
import { Logo, Search } from "../../icons";

const MotionBox = motion.create(Box);

const dropdownSpring = {
  type: "spring" as const,
  stiffnnes: 420,
  dumping: 38,
  mass: 0.82,
};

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

export const Home = () => {
  const { data } = useGetHeaderMenu({
    handles: [
      "women-shoes",
      "women-dancewear",
      "women-tights",
      "women-collections",
      "men-shoes",
      "men-dancewear",
      "men-tights",
      "men-collections",
      "children-shoes",
      "children-dancewear",
      "children-tights",
      "children-collections",
      "accessories"
    ],
    country: "US",
    language: "EN",
  });

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState(1);

  const activeMenu = activeIndex !== null ? menuItems[activeIndex] : null;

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

  return (
    <>
      <AppBar elevation={0} sx={{ display: "flex", alignItems: "center", paddingInline: 3, justifyContent:"center", backgroundColor: "transparent", }}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between", gap: 5,  maxWidth: 1100, width: "100%", }}>
          
          <Box sx={{width: 120}}>
            <Logo sx={{width: 55, height: 55}}/>
          </Box>
          
          <Box
            onMouseLeave={closeMenu}
            sx={{
              position: "relative",
              display: "flex",
              justifyContent: "center",
              width: "100%",
            }}
          >
            <Box
              component="ul"
              sx={{
                position: "relative",
                zIndex: 20,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 3,
                maxWidth: 700,
                width: "100%",
                listStyle: "none",
                p: 0,
                m: 0,
                height: 64,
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
                        color: "black",
                        fontSize: 13,
                        textTransform: "uppercase",
                        opacity: activeIndex && !active ? 0.5 : 1,
                        transition: "opacity 180ms ease",
                      }}
                    >
                      {item.label}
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

            <AnimatePresence mode="sync">
              {activeMenu && activeIndex !== null && activeItems.length > 0 && (
                <MotionBox
                  initial={{
                    opacity: 0,
                    height: 0,
                    scale: 0.985,
                  }}
                  animate={{
                    opacity: 1,
                    height: 400,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    height: 0,
                    scale: 0.985,
                  }}
                  transition={{
                    height: dropdownSpring,
                    scale: {
                      type: "spring",
                      stiffness: 450,
                      damping: 38,
                      mass: 0.8,
                    },
                    opacity: { duration: 0.14 },
                  }}
                  sx={{
                    position: "absolute",
                    top: 64,
                    left: 0,
                    right: 0,
                    zIndex: 10,
                    overflow: "visible",
                    transformOrigin: "top center",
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
                        height: 400,
                        overflow: "hidden",
                        borderRadius: 5,
                        background: "rgba(255, 255, 255, 0.8)",
                        boxShadow: "0px 0px 0px 1px #eeeeee",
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
                              position: "absolute",
                              inset: 0,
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
                                display: "grid",
                                gridTemplateColumns: `repeat(${Math.min(activeItems.length, 4)}, minmax(0, 1fr))`,
                                columnGap: 10,
                                padding: "35px 40px 36px 40px",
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
                                    sx={{ minWidth: 0 }}
                                  >
                                    <Link
                                      component={RouterLink}
                                      to={`/collections/${titleItem.resource?.handle ?? "#"}`}
                                      sx={{
                                        display: "inline-block",
                                        mb: 5,
                                        color: "black",
                                        textTransform: "uppercase",
                                        textDecoration: "none",
                                        fontSize: 14,
                                        fontWeight: 500,
                                      }}
                                    >
                                      {titleItem.title}
                                    </Link>

                                    <Box
                                      sx={{
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: 3,
                                      }}
                                    >
                                      {group.items
                                        .slice(1)
                                        .map((item) => (
                                          <Link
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
                                  </MotionBox>
                                );
                              })}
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

          <Box sx={{display: "flex", gap: 2, alignItems: "center", justifyContent: "flex-end", width: 120, height: 50,}}>
           <Search />
           <Search />
           <Search />
          </Box>
        </Toolbar>
      </AppBar>
    </>
  );
};
