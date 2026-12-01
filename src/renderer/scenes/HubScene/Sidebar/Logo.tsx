import classNames from "classnames";
import { actions } from "common/actions";
import React from "react";
import { useAppDispatch, useAppSelector } from "renderer/hooks/redux";
import modals from "renderer/modals";
import styled, * as styles from "renderer/styles";
import { ambientWind } from "common/util/navigation";
import { isSecretClick } from "common/helpers/secret-click";
import appWhiteLogo from "static/images/logos/app-white.svg";

const LogoButton = styled.button.withConfig({
  displayName: "LogoButton",
})`
  ${styles.resetButton};

  text-align: center;
  cursor: pointer;

  margin: 10px 12px 4px;
  height: auto;
  padding: 6px 4px;

  /* 95itch: logo sits in a sunken frame */
  background: #c0c0c0;
  box-shadow: inset -1px -1px #ffffff, inset 1px 1px #808080,
    inset -2px -2px #dfdfdf, inset 2px 2px #000000;

  img {
    width: 120px;
    margin: 6px 0;
    /* 95itch: the white logo needs to read on a gray background */
    filter: invert(1);
  }
`;

const Logo = () => {
  const dispatch = useAppDispatch();
  const appVersion = useAppSelector((rs) => rs.system.appVersion);

  const onClick = (e: React.MouseEvent<any>) => {
    if (isSecretClick(e)) {
      dispatch(
        actions.openModal(
          modals.secretSettings.make({
            wind: "root",
            title: "Secret settings",
            message: "",
            widgetParams: {},
          })
        )
      );
      return;
    }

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
    <LogoButton
      type="button"
      title={appVersion}
      className={classNames("logo-div")}
      onClick={onClick}
    >
      <img src={appWhiteLogo} />
    </LogoButton>
  );
};

export default React.memo(Logo);
