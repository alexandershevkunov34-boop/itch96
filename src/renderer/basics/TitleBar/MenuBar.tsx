import { actions } from "common/actions";
import { MenuItem, MenuTemplate } from "common/types";
import { ambientNavigation, ambientWind } from "common/util/navigation";
import React from "react";
import { useAppDispatch, useAppSelector } from "renderer/hooks/redux";
import styled from "renderer/styles";
import { T } from "renderer/t";

const MenuBarDiv = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  flex-shrink: 0;
  -webkit-app-region: no-drag;
`;

const MenuButton = styled.button`
  background: transparent;
  border: 0;
  margin: 0;
  padding: 4px 12px;
  font: inherit;
  font-size: 18px;
  color: #000000;
  cursor: default;

  &:hover {
    box-shadow: inset -1px -1px #808080, inset 1px 1px #ffffff;
  }
  &:active,
  &.open {
    box-shadow: inset -1px -1px #ffffff, inset 1px 1px #808080;
  }
  &:focus {
    outline: none;
  }
`;

const isAccountMenu = (item: MenuItem) =>
  !!item.localizedLabel &&
  String(item.localizedLabel[0]).startsWith("menu.account");

/** top-level menus that make sense in a Win95-style menu bar */
const useRootMenus = (): MenuTemplate => {
  const template = useAppSelector((rs) => rs.ui.menu.template);
  return template.filter(
    (item) => !!item.submenu && item.submenu.length > 0 && !isAccountMenu(item)
  );
};

const MenuBar = () => {
  const dispatch = useAppDispatch();
  const wind = ambientWind();
  const tab = useAppSelector((rs) => ambientNavigation(rs).tab);
  const rootMenus = useRootMenus();

  const nav = (url: string) => ({
    action: actions.navigate({ wind, url }),
  });

  // The "Go" menu does not exist in stock itch, so we build it here.
  const goMenu: MenuItem = {
    localizedLabel: ["95itch.menu.go"],
    submenu: [
      {
        localizedLabel: ["browser.back"],
        accelerator: "Alt+Left",
        action: actions.tabGoBack({ wind, tab }),
      },
      {
        localizedLabel: ["browser.forward"],
        accelerator: "Alt+Right",
        action: actions.tabGoForward({ wind, tab }),
      },
      { type: "separator" },
      { localizedLabel: ["sidebar.explore"], ...nav("itch://featured") },
      { localizedLabel: ["sidebar.library"], ...nav("itch://library") },
      { localizedLabel: ["sidebar.collections"], ...nav("itch://collections") },
      { localizedLabel: ["sidebar.dashboard"], ...nav("itch://dashboard") },
      { type: "separator" },
      { localizedLabel: ["sidebar.downloads"], ...nav("itch://downloads") },
      { localizedLabel: ["sidebar.preferences"], ...nav("itch://preferences") },
    ],
  };

  // File, Edit, View, Go, Help (the account menu is reachable via the user
  // button on the right instead)
  const menus: MenuItem[] = [];
  const help = rootMenus.find((m) => m.role === "help");
  for (const m of rootMenus) {
    if (m !== help) {
      menus.push(m);
    }
  }
  menus.push(goMenu);
  if (help) {
    menus.push(help);
  }

  const open = (e: React.MouseEvent<HTMLButtonElement>, item: MenuItem) => {
    const rect = e.currentTarget.getBoundingClientRect();
    dispatch(
      actions.popupContextMenu({
        wind,
        template: item.submenu ?? [],
        clientX: rect.left,
        clientY: rect.bottom,
      })
    );
  };

  return (
    <MenuBarDiv role="menubar">
      {menus.map((item, i) => (
        <MenuButton key={i} onClick={(e) => open(e, item)}>
          {item.localizedLabel ? T(item.localizedLabel) : item.label}
        </MenuButton>
      ))}
    </MenuBarDiv>
  );
};

export default MenuBar;
