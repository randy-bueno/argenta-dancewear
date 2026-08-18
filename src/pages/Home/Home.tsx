import {
  Box,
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

export const Home = () => {
  const theme = useTheme();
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
      "accessories",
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
    <React.Fragment>
      <Box
        sx={{
          width: "100%",
          display: "flex",
          position: "relative",
          height: 30,
          zIndex: 999,
          justifyContent: "center",
          backgroundColor: theme.palette.secondary.main,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 1,
            width: 1180,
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
       <Box component="nav"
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
            <Box sx={{ width: 110 }}>
              <IconButton size="small">
                <Bars />
              </IconButton>
            </Box>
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
            </Box>
          </Box>
        </Toolbar>
      </Box>

      {/* DESKTOP MENU  */}
      <Box component="nav"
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
              maxWidth: 1200,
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
              animate={{ opacity: 1, height: 300 }}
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
                    height: 300,
                    overflow: "hidden",
                    backgroundColor: "rgba(255, 255, 255, 0.9)",
                    backdropFilter: "saturate(100%) blur(5px)",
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
                            maxWidth: 650,
                            display: "flex",
                            justifyContent: "space-between",
                            padding: 3,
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
                                  <ArrowRight sx={{ width: 13, height: 13 }} />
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

      <Typography variant="h3" color="warning">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandae
        eligendi doloribus molestias voluptate corporis quisquam est fugit?
        Atque exercitationem inventore nemo architecto repellat magni cum id sed
        cumque, provident sit quia accusamus labore error voluptate quis
        voluptates mollitia blanditiis iste ducimus alias culpa ab non
        voluptatem. Labore deleniti ex quasi illum possimus quisquam quas
        tempore aperiam, optio accusantium, assumenda consectetur suscipit ea
        incidunt? Aperiam, error recusandae. Molestiae doloribus deserunt
        sapiente asperiores magni nulla architecto ipsa a nobis. Neque aliquam
        tempore dignissimos libero, ex assumenda ipsam quae architecto corporis,
        commodi pariatur quos totam blanditiis nostrum vitae quidem deserunt
        tenetur placeat? Quod eaque et, beatae quos necessitatibus porro
        dolorem, excepturi qui odio nostrum cupiditate omnis libero nam delectus
        deserunt! Error quas possimus magnam cum nemo hic modi debitis,
        doloribus delectus sequi consequuntur eum fuga corrupti pariatur
        eligendi ut assumenda, excepturi dolore necessitatibus blanditiis nam
        voluptas reprehenderit! Neque dignissimos, harum quia laboriosam
        corporis accusamus illum asperiores fuga, modi rem inventore tempore
        explicabo sequi, est esse. Ut qui excepturi ducimus explicabo distinctio
        iusto obcaecati ad iure totam fugit quibusdam sint, rerum deserunt
        voluptas nulla tenetur, recusandae asperiores nemo temporibus! Laborum
        porro, repellendus omnis eum unde aliquam modi! Aliquid, error quia
        excepturi distinctio praesentium quod temporibus. Sint at quia labore
        quibusdam architecto. Vel dicta repellat accusantium, pariatur minus
        delectus nam sint totam a quis dolores? Adipisci autem modi consequatur
        alias error, amet in sit, rem, recusandae illum ex magni est! Quaerat
        deserunt veritatis laborum accusamus debitis eos aspernatur impedit
        possimus alias necessitatibus? Amet nobis tempora veritatis error magni
        soluta consequuntur aspernatur, nesciunt repellendus nam nisi dolores
        iure sequi dolorem voluptatem excepturi? Obcaecati assumenda tenetur et
        impedit vitae suscipit expedita ipsa deleniti reiciendis aliquid dolor
        nisi totam ipsam, quasi fuga, consequuntur iusto, aspernatur labore
        reprehenderit. Obcaecati distinctio illo dolor fuga repellendus
        perspiciatis voluptates. Dignissimos tempore incidunt iste! Vitae
        praesentium aliquid minima consequatur sit ad quia non voluptatibus
        deserunt officia vero quo quas eos earum impedit dicta, fugit doloribus
        quibusdam minus sapiente magnam est ea atque! Veritatis voluptatem harum
        laboriosam quidem aut? Sit ducimus ipsa odio, itaque laudantium neque
        dignissimos quisquam sed, deleniti esse, reiciendis quas doloribus vero
        animi molestias veritatis minima qui debitis eveniet ullam voluptate
        expedita! Modi sit id amet. Quas asperiores quisquam esse hic aut
        itaque, at adipisci voluptate quia alias voluptas, explicabo sequi
        provident quidem aspernatur facere. Nisi, id at. Facere, dolorem quia
        dicta labore ducimus assumenda molestias eligendi laudantium sed et quis
        aperiam suscipit ea, cumque temporibus exercitationem aliquam eaque
        dolor asperiores recusandae rem quibusdam odio nam. Sint nihil deserunt
        iure esse facere quis assumenda commodi necessitatibus alias maxime?
        Minus, laboriosam sint. Accusantium, at eveniet consequuntur quia illum
        minus pariatur nemo. Placeat adipisci aut quibusdam deleniti magni!
        Laborum dolorum dolor doloremque dolore itaque aspernatur commodi minus
        delectus totam quos, voluptates voluptate provident eius veniam magnam
        eveniet temporibus sed numquam. Error maxime officia amet minus soluta
        assumenda officiis cumque, explicabo dicta ipsam reprehenderit adipisci
        libero, ut dolore accusantium laborum perspiciatis beatae deserunt
        maiores est voluptas ab. Necessitatibus at ut unde qui repellat
        voluptate.
      </Typography>
    </React.Fragment>
  );
};
