import classNames from "classnames";
import { actions } from "common/actions";
import env from "renderer/env";
import { Space } from "common/helpers/space";
import { ExtendedWindow, TabInstance } from "common/types";
import { ambientWind, ambientWindState } from "common/util/navigation";
import React from "react";
import NewVersionAvailable from "renderer/basics/TitleBar/NewVersionAvailable";
import UserMenu from "renderer/basics/TitleBar/UserMenu";
import MenuBar from "renderer/basics/TitleBar/MenuBar";
import { useAppDispatch, useAppSelector } from "renderer/hooks/redux";
import modals from "renderer/modals";
import styled, * as styles from "renderer/styles";
import { T } from "renderer/t";
import { isSecretClick } from "common/helpers/secret-click";
import titleIcon from "static/images/window/itch/icon-32.png";

const DraggableDiv = styled.div`
  ${styles.singleLine};
  -webkit-app-region: drag;

  flex: 1 1;
  display: flex;
  align-self: stretch;
`;

const Spacer = styled.div`
  width: 8px;
  flex-shrink: 0;
`;

const DraggableDivInner = styled.div`
  flex: 1 1;
  display: flex;
  align-self: center;
  align-items: center;
  max-width: 100%;
`;

const Filler = styled.div`
  flex: 1 1;
`;

/*
 * 95itch: Win95-style title bar. Gray gradient from dark gray (left) to
 * regular gray (right), followed by a menu bar row.
 */
const TitleBarWrapper = styled.div`
  width: 100%;
  flex-shrink: 0;
  background: #c0c0c0;
`;

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  /* ~32px in total, like a Windows 11 title bar */
  height: 26px;
  margin: 3px;
  padding: 0 2px 0 4px;
  background: linear-gradient(to right, #404040, #808080);
`;

const TitleDiv = styled.div`
  ${styles.singleLine};

  color: #ffffff;
  font-weight: bold;
  font-size: 15px;
  letter-spacing: 0.2px;
`;

const TitleIcon = styled.img`
  width: 18px;
  height: 18px;
  margin-right: 6px;
  flex-shrink: 0;
  image-rendering: pixelated;
`;

const CaptionButtons = styled.div`
  display: flex;
  gap: 2px;
  -webkit-app-region: no-drag;
`;

const CaptionButton = styled.button`
  ${styles.win95Raised};
  width: 22px;
  height: 20px;
  padding: 0;
  margin: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: default;
  color: #000000;
  font-size: 12px;
  line-height: 1;

  &:active {
    ${styles.win95Sunken};
    background: #c0c0c0;
  }
  &:focus {
    outline: none;
  }

  &.close {
    margin-left: 2px;
  }
`;

const MenuRow = styled.div`
  display: flex;
  align-items: center;
  height: 28px;
  padding: 0 2px;
  border-bottom: 1px solid #808080;
  box-shadow: 0 1px #ffffff;
  margin-bottom: 2px;
`;

const emptyObj = {} as TabInstance;

interface Props {
  tab: string;
}

const TitleBar = ({ tab }: Props) => {
  const dispatch = useAppDispatch();
  const tabInstance = useAppSelector(
    (rs) => ambientWindState(rs).tabInstances[tab] || emptyObj
  );
  const macos = useAppSelector((rs) => rs.system.macos);

  const iw = (window as unknown as ExtendedWindow).windSpec;
  const secondary = iw.role == "secondary";

  let label = Space.fromInstance(tab, tabInstance).lazyLabel();

  const loggedIn = tab !== "login";
  if (!loggedIn) {
    if (macos) {
      label = "";
    } else {
      label = env.appName;
    }
  }

  const onClick = (e: React.MouseEvent<any>) => {
    if (isSecretClick(e)) {
      dispatch(
        actions.openModal(
          modals.secretSettings.make({
            wind: ambientWind(),
            title: "Secret settings",
            message: "",
            widgetParams: {},
          })
        )
      );
    }
  };

  const wind = ambientWind();
  const control = (op: "minimize" | "toggleMaximize" | "close") => () =>
    dispatch(actions.windowControl({ wind, op }));

  return (
    <TitleBarWrapper className="title-bar">
      <TitleRow>
        <DraggableDiv id="title-draggable" onClick={onClick}>
          <DraggableDivInner>
            {/* app icon: placeholder until the real 95itch icon lands */}
            <TitleIcon src={titleIcon} alt="" />
            <TitleDiv className="title-bar-text">{T(label)}</TitleDiv>
            <Filler />
          </DraggableDivInner>
        </DraggableDiv>
        <CaptionButtons>
          <CaptionButton onClick={control("minimize")} title="Minimize">
            <svg width="8" height="8" viewBox="0 0 8 8" shapeRendering="crispEdges">
              <rect x="0" y="6" width="6" height="2" fill="#000" />
            </svg>
          </CaptionButton>
          <CaptionButton onClick={control("toggleMaximize")} title="Maximize">
            <svg width="9" height="9" viewBox="0 0 9 9" shapeRendering="crispEdges">
              <path d="M0 0h9v9H0zM1 2h7v6H1z" fill="#000" fillRule="evenodd" />
            </svg>
          </CaptionButton>
          <CaptionButton
            className="close"
            onClick={control("close")}
            title="Close"
          >
            <svg width="8" height="7" viewBox="0 0 8 7" shapeRendering="crispEdges">
              <path
                d="M0 0h2v1h1v1h2V1h1V0h2v1H7v1H6v1H5v1h1v1h1v1h1v1H6V6H5V5H3v1H2v1H0V6h1V5h1V4h1V3H2V2H1V1H0z"
                fill="#000"
              />
            </svg>
          </CaptionButton>
        </CaptionButtons>
      </TitleRow>
      {loggedIn && !secondary ? (
        <MenuRow>
          <MenuBar />
          <Filler />
          <UserMenu />
          <NewVersionAvailable />
        </MenuRow>
      ) : null}
    </TitleBarWrapper>
  );
};

export default TitleBar;
