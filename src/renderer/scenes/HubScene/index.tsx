import { ExtendedWindow } from "common/types";
import { ambientNavigation } from "common/util/navigation";
import React from "react";
import TitleBar from "renderer/basics/TitleBar";
import { useAppSelector } from "renderer/hooks/redux";
import HubContent from "renderer/scenes/HubScene/HubContent";
import Sidebar from "renderer/scenes/HubScene/Sidebar/Sidebar";
import styled from "renderer/styles";

const HubSceneDiv = styled.div`
  overflow: hidden;
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  flex-direction: column;
`;

const Body = styled.div`
  display: flex;
  flex-direction: row;
  flex: 1 1 0;
  min-height: 0;
  min-width: 0;
  overflow: hidden;
`;

// 95itch: the title bar + menu bar span the whole window width, above
// both the sidebar and the content (like a classic Win95 app)
const TopBar = () => {
  const tab = useAppSelector((rs) => ambientNavigation(rs).tab);
  return <TitleBar tab={tab} />;
};

const HubScene = () => {
  const iw = (window as unknown as ExtendedWindow).windSpec;

  return (
    <HubSceneDiv>
      <TopBar />
      <Body>
        {iw.role == "main" ? <Sidebar /> : null}
        <HubContent />
      </Body>
    </HubSceneDiv>
  );
};

// Layout renders again on window focus and when modals open, none of
// which changes anything in here
export default React.memo(HubScene);
