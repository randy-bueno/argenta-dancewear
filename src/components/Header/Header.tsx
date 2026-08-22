import React, { useCallback, useState } from "react";
import { HeaderDesktop } from "../HeaderDesktop";
import { HeaderMobile } from "../HeaderMobile";
import { useGetHeaderMenu } from "../../hooks/useHeaderMenu";
import { handleMenu } from "../../helpers/HandleMenu";
import { menuItems } from "../../helpers/Const";

export const Header = () => {
  const { data } = useGetHeaderMenu({
    handles: handleMenu,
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
      <HeaderMobile
        activeIndex={activeIndex}
        activeItems={activeItems}
        activeMenu={activeMenu}
        closeMenu={closeMenu}
        menuItems={menuItems}
        openMenu={openMenu}
      />

      <HeaderDesktop
        direction={direction}
        activeIndex={activeIndex}
        activeItems={activeItems}
        activeMenu={activeMenu}
        closeMenu={closeMenu}
        menuItems={menuItems}
        openMenu={openMenu}
      />
    </React.Fragment>
  );
};
