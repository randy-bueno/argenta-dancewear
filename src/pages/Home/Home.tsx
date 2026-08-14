import { useCallback, useState } from "react";
import { AppBar, Box, Toolbar, Typography } from "@mui/material";
import {
  AnimatePresence,
  motion,
  type Variants,
} from "motion/react";
import { menuItems } from "../../helpers/Const";

const indicatorSpring = {
  type: "spring" as const,
  stiffness: 550,
  damping: 40,
  mass: 0.72,
};

const dropdownSpring = {
  type: "spring" as const,
  stiffness: 420,
  damping: 38,
  mass: 0.82,
};

/*
  El nuevo contenido entra según direction.

  direction = 1
  ---------------->
  siguiente menú

  direction = -1
  <----------------
  menú anterior
*/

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

/*
  Stagger interior.

  No usamos Y aquí.

  Las columnas también siguen ligeramente
  la dirección horizontal.
*/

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

/* ============================================================
   SMALL ICON
============================================================ */

function Chevron({ active }: { active: boolean }) {
  return (
    <motion.svg
      width="9"
      height="9"
      viewBox="0 0 10 10"
      fill="none"
      animate={{
        rotate: active ? 180 : 0,
      }}
      transition={indicatorSpring}
      style={{
        display: "block",
        flexShrink: 0,
      }}
    >
      <path
        d="M2.25 3.75L5 6.5L7.75 3.75"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

export const Home = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState(1);

  const activeMenu = activeIndex !== null ? menuItems[activeIndex] : null;

  const openMenu = useCallback(
    (nextIndex: number) => {
      if (activeIndex === null) {
        setDirection(1);
        setActiveIndex(nextIndex);
        return;
      }

      if (nextIndex === activeIndex) {
        return;
      }

      setDirection(nextIndex > activeIndex ? 1 : -1);
      setActiveIndex(nextIndex);
    },
    [activeIndex],
  );

  const closeMenu = useCallback(() => {
    setActiveIndex(null);
  }, []);

  return (
    <AppBar elevation={0} sx={{backgroundColor: "white"}}>
      <Toolbar sx={{display: "flex", justifyContent: "center"}}>
       
        <Box
          onMouseLeave={closeMenu}
          sx={{
            position: "relative",
          }}
        >
          {/* =================================================
                NAVIGATION
            ================================================= */}

          <Box
              onMouseLeave={closeMenu}
            sx={{

              display: "flex",
              justifyContent: "center",
              gap: 5,
              position: "relative",
              zIndex: 20,
              height: 20,
              width: "100%",
              padding: 2,
              
            }}
          >
            {menuItems.map((item, index) => {
              const active = index === activeIndex;

              return (
                <Box
                  key={item.label}
                  component="button"
                  type="button"
                  onMouseEnter={() => openMenu(index)}
                  onFocus={() => openMenu(index)}
                  onClick={() => {
                    if (active) {
                      closeMenu();
                    } else {
                      openMenu(index);
                    }
                  }}
                  sx={{
                    position: "relative",

                    border: 0,
                    outline: 0,

                    p: 0,

                    minWidth: 0,

                    cursor: "pointer",

                    background: "transparent",

                    borderRadius: "7px",

                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",

                   
                    transition: "color 160ms ease",

                   
                  }}
                >
                  {/* =========================================
                        SLIDING INDICATOR
                    ========================================= */}

                  {active && (
                    <motion.span
                      layoutId="active-nav-item"
                      transition={indicatorSpring}
                      style={{
                        position: "absolute",

                        inset: 0,

                        borderRadius: 7,

                        background: "rgba(78, 113, 100, .23)",
              

                        border: "1px solid rgba(137, 170, 158, .025)",

                        boxShadow: "inset 0 1px 0 rgba(255,255,255,.016)",

                        zIndex: 0,
                      }}
                    />
                  )}

                  <Box
                    sx={{
                      position: "relative",
                      zIndex: 1,
                      padding: 2,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",

                      gap: 2,

                      pointerEvents: "none",
                    }}
                  >
                    <Typography
                      component="span"
                      sx={{
                        fontSize: 13,
                        fontWeight: 500,

                        letterSpacing: "-0.012em",

                        lineHeight: 1,

                        whiteSpace: "nowrap",
                      }}
                    >
                      {item.label}
                    </Typography>

               
                      <Chevron active={active} />
                  
                  </Box>
                </Box>
              );
            })}
          </Box>

          {/* =================================================
                DROPDOWN
            ================================================= */}

          <AnimatePresence>
            {activeMenu && activeIndex !== null && (
              <motion.div
                initial={{
                  opacity: 0,
                  height: 0,
                  scale: 0.985,
                }}
                animate={{
                  opacity: 1,
                  height: 185, // 181 + los 4px del puente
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

                  opacity: {
                    duration: 0.14,
                  },
                }}
                style={{
                  position: "absolute",

                  // IMPORTANTE:
                  // empieza justo debajo del nav, no en 47
                  top: 30,
                  left: 0,
                  right: 0,

                  zIndex: 10,

                  // dejamos visible el espacio/puente
                  overflow: "visible",

                  transformOrigin: "top center",
                }}
              >
                {/* Dropdown visual.
          El paddingTop crea los 4px de separación visual,
          pero el mouse sigue estando dentro del elemento. */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    paddingTop: 4,
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      width: "100%",
                      height: 181,

                      overflow: "hidden",

                      borderRadius: 10,

                      background: "rgba(7, 20, 16, .985)",

                      border: "1px solid rgba(144, 184, 169, .07)",

                      boxShadow: `
              0 22px 55px rgba(0,0,0,.29),
              0 5px 14px rgba(0,0,0,.14),
              inset 0 1px 0 rgba(255,255,255,.014)
            `,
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
                        <motion.div
                          key={activeIndex}
                          custom={direction}
                          variants={pageVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          style={{
                            position: "absolute",
                            inset: 0,
                          }}
                        >
                          <motion.div
                            custom={direction}
                            variants={columnsContainer}
                            initial="hidden"
                            animate="visible"
                            style={{
                              width: "100%",
                              height: "100%",

                              display: "grid",
                              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",

                              columnGap: "25px",
                              padding: "22px 22px 20px 22px",
                            }}
                          >
                            {activeMenu.columns.map((column) => (
                              <motion.div
                                key={`${activeMenu.label}-${column.title}`}
                                custom={direction}
                                variants={columnVariants}
                                style={{
                                  minWidth: 0,
                                }}
                              >
                                <Typography
                                  sx={{
                                    mb: "13px",
                                    fontSize: "8px",
                                    fontWeight: 650,
                                    lineHeight: 1,
                                    letterSpacing: ".045em",
                                    color: "rgba(137,166,155,.39)",
                                  }}
                                >
                                  {column.title}
                                </Typography>

                                <Box
                                  sx={{
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "flex-start",
                                    gap: "10px",
                                  }}
                                >
                                  {column.items.map((link, linkIndex) => (
                                    <motion.a
                                      key={link}
                                      href="#"
                                      onClick={(event) =>
                                        event.preventDefault()
                                      }
                                      initial={{
                                        opacity: 0,
                                        x: direction > 0 ? 5 : -5,
                                      }}
                                      animate={{
                                        opacity: 1,
                                        x: 0,
                                      }}
                                      transition={{
                                        delay: 0.06 + linkIndex * 0.018,
                                        duration: 0.2,
                                        ease: [0.22, 1, 0.36, 1],
                                      }}
                                      style={{
                                        display: "inline-flex",
                                        textDecoration: "none",
                                        color: "rgba(231,239,236,.83)",
                                        fontSize: 12,
                                        fontWeight: 500,
                                        letterSpacing: "-0.01em",
                                        lineHeight: 1.15,
                                        whiteSpace: "nowrap",
                                        cursor: "pointer",
                                      }}
                                      whileHover={{
                                        x: 2,
                                        color: "rgba(255,255,255,1)",
                                        transition: {
                                          duration: 0.12,
                                        },
                                      }}
                                    >
                                      {link}
                                    </motion.a>
                                  ))}
                                </Box>
                              </motion.div>
                            ))}
                          </motion.div>
                        </motion.div>
                      </AnimatePresence>
                    </Box>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Box>
      </Toolbar>
      
    </AppBar>
  );
};
