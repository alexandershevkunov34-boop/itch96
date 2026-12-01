import { actions } from "common/actions";
import { ambientWind } from "common/util/navigation";
import React from "react";
import Filler from "renderer/basics/Filler";
import { useAppDispatch, useAppSelector } from "renderer/hooks/redux";
import styled, * as styles from "renderer/styles";
import { getUserCoverURL } from "renderer/util/get-user-cover-url";

const UserMenuButton = styled.button`
  ${styles.resetButton};

  display: flex;
  flex-direction: row;
  align-items: center;

  padding: 1px 6px;
  margin-right: 4px;
  color: #000000;
  font-size: 14px;

  &:hover {
    box-shadow: inset -1px -1px #808080, inset 1px 1px #ffffff;
    cursor: default;
  }

  animation: ${styles.animations.enterTop} 0.2s;

  .icon {
    margin: 0;
    transition: all 0.2s;
  }

  img {
    height: 18px;
    width: 18px;
    margin-right: 6px;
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
      <Filler />
    </UserMenuButton>
  );
};

export default UserMenu;
