import { actions } from "common/actions";
import { ambientWind } from "common/util/navigation";
import React from "react";
import { useAppDispatch, useAppSelector } from "renderer/hooks/redux";
import styled, * as styles from "renderer/styles";
import { getUserCoverURL } from "renderer/util/get-user-cover-url";

const UserMenuButton = styled.button`
  ${styles.resetButton};

  display: flex;
  flex-direction: row;
  align-items: center;

  padding: 3px 10px 3px 6px;
  margin-right: 4px;
  min-width: 190px;
  height: 40px;
  color: #000000;
  font-size: 18px;

  /* 95itch: big raised button, like in the concept */
  background: #c0c0c0;
  box-shadow: inset -1px -1px #000000, inset 1px 1px #ffffff,
    inset -2px -2px #808080, inset 2px 2px #dfdfdf;

  &:active {
    box-shadow: inset -1px -1px #ffffff, inset 1px 1px #000000,
      inset -2px -2px #dfdfdf, inset 2px 2px #808080;
  }

  .arrow {
    margin-left: auto;
    padding-left: 12px;
    display: flex;
  }

  animation: ${styles.animations.enterTop} 0.2s;

  .icon {
    margin: 0;
    transition: all 0.2s;
  }

  img {
    height: 30px;
    width: 30px;
    margin-right: 10px;
    border-radius: 0;
    flex-shrink: 0;
  }

  span {
    flex-shrink: 1;
    ${styles.singleLine};
  }
`;

const UserMenu = () => {
  const dispatch = useAppDispatch();
  const me = useAppSelector((rs) => rs.profile.profile?.user);
  if (!me) {
    return null; // cf. #1405
  }

  const openMenu = (e: React.MouseEvent<any>) => {
    if (e.button === 0) {
      dispatch(
        actions.openUserMenu({
          wind: ambientWind(),
          clientX: e.clientX,
          clientY: e.clientY,
        })
      );
    }
  };

  return (
    <UserMenuButton type="button" className="user-menu" onMouseDown={openMenu}>
      <img src={getUserCoverURL(me)} />
      <span>{me.displayName || me.username}</span>
      <span className="arrow">
        <svg width="10" height="6" viewBox="0 0 10 6" shapeRendering="crispEdges">
          <path d="M0 0h10L5 6z" fill="#000" />
        </svg>
      </span>
    </UserMenuButton>
  );
};

export default UserMenu;
