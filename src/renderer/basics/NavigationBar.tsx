import { actions } from "common/actions";
import { ambientTab, ambientWind } from "common/util/navigation";
import { ITCH_URL_RE, isItchioOrigin } from "common/constants/urls";
import { transformUrl } from "renderer/util/url";
import React, { useEffect, useRef, useState } from "react";
import Win95Icon from "renderer/basics/icons/Win95Icon";
import * as styles from "renderer/styles";
import styled, { controlHeight, css } from "renderer/styles";
import { useAppDispatch, useAppSelector } from "renderer/hooks/redux";
import { useTab } from "renderer/hooks/useTab";
import { useWatcher } from "renderer/hooks/useWatcher";
import { T } from "renderer/t";
import {
  dispatchTabEvolve,
  dispatchTabReloaded,
  dispatchTabStop,
  dispatchOpenTabBackHistory,
  dispatchTabGoBack,
  dispatchOpenTabForwardHistory,
  dispatchTabGoForward,
} from "renderer/hocs/tab-utils";

const HTTPS_RE = /^https:\/\//;
const HTTP_RE = /^http:\/\//;
const ITCH_RE = /^itch:\/\//;

const NavigationBarDiv = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 4px;

  flex-grow: 1;
  flex-shrink: 1;
  overflow: hidden;
`;

const addressBorderWidth = 1;

const browserAddressStyle = css`
  ${styles.singleLine};
  height: 100%;
  line-height: ${controlHeight - 4}px;
  border-radius: 0;
  font-size: 14px;
  padding: 0;
  padding-left: 6px;
  padding-right: 6px;
  width: 100%;
  color: #000000;

  /* 95itch: sunken white address field */
  border: 0;
  background: #ffffff;
  box-shadow: inset -1px -1px #ffffff, inset 1px 1px #808080,
    inset -2px -2px #dfdfdf, inset 2px 2px #000000;

  &:focus {
    outline: none;
  }
`;

const ToolButtonStyled = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1px;
  flex-shrink: 0;
  width: 60px;
  height: 46px;
  padding: 2px;
  margin: 0;
  background: transparent;
  border: 0;
  color: #000000;
  font: inherit;
  font-size: 13px;
  cursor: default;

  &:hover:not(:disabled) {
    box-shadow: inset -1px -1px #808080, inset 1px 1px #ffffff;
  }
  &:active:not(:disabled) {
    box-shadow: inset -1px -1px #ffffff, inset 1px 1px #808080;
  }
  &:focus {
    outline: none;
  }
  &:disabled {
    color: #808080;
    text-shadow: 1px 1px #ffffff;
    svg {
      opacity: 0.4;
      filter: grayscale(1);
    }
  }
`;

const DropArrowStyled = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 14px;
  height: 46px;
  margin: 0 4px 0 -4px;
  padding: 0;
  background: transparent;
  border: 0;
  cursor: default;

  &:hover:not(:disabled) {
    box-shadow: inset -1px -1px #808080, inset 1px 1px #ffffff;
  }
  &:disabled {
    opacity: 0.4;
  }
  &:focus {
    outline: none;
  }
`;

// small black triangle that opens the history list, like in the classics
const DropArrow = ({
  disabled,
  onClick,
}: {
  disabled?: boolean;
  onClick: React.MouseEventHandler<HTMLButtonElement>;
}) => (
  <DropArrowStyled type="button" disabled={disabled} onClick={onClick}>
    <svg width="7" height="4" viewBox="0 0 7 4" shapeRendering="crispEdges">
      <path d="M0 0h7L3.5 4z" fill="#000" />
    </svg>
  </DropArrowStyled>
);

interface ToolButtonProps {
  icon: "back" | "forward" | "refresh" | "stop";
  label: string;
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  onContextMenu?: React.MouseEventHandler<HTMLButtonElement>;
}

const ToolButton = ({
  icon,
  label,
  disabled,
  onClick,
  onContextMenu,
}: ToolButtonProps) => (
  <ToolButtonStyled
    type="button"
    disabled={disabled}
    onClick={onClick}
    onContextMenu={onContextMenu}
  >
    <Win95Icon name={icon} size={24} />
    <span>{T([label])}</span>
  </ToolButtonStyled>
);

const AddressWrapper = styled.div`
  height: ${controlHeight}px;
  flex-grow: 1;
  min-width: 0;
`;

const AddressInput = styled.input`
  ${browserAddressStyle};

  color: #000000;
`;

const AddressDiv = styled.div`
  ${browserAddressStyle};

  .security-theater-bit {
    color: #006400;
  }

  .fluff-bit {
    color: #000080;
  }
`;

const Url = ({ url }: { url: string | undefined }) => {
  if (!url) {
    return null;
  }

  if (HTTPS_RE.test(url)) {
    return (
      <span>
        <span className="security-theater-bit">{"https://"}</span>
        {url.replace(HTTPS_RE, "")}
      </span>
    );
  }

  if (ITCH_RE.test(url)) {
    return (
      <span>
        <span className="fluff-bit">{"itch://"}</span>
        {url.replace(ITCH_RE, "")}
      </span>
    );
  }

  if (!HTTP_RE.test(url)) {
    return null;
  }

  return <>{url}</>;
};

interface AddressBarProps {
  loading: boolean;
}

const AddressBar = ({ loading }: AddressBarProps) => {
  const tab = useTab();
  const dispatch = useAppDispatch();
  const url = useAppSelector((rs) => ambientTab(rs, { tab }).location?.url);
  const internalPage = useAppSelector(
    (rs) => ambientTab(rs, { tab }).location?.internalPage
  );

  // a new tab starts with the address ready to type in
  const [editing, setEditing] = useState(internalPage === "new-tab");
  const input = useRef<HTMLInputElement>(null);

  // going somewhere else ends the edit
  const [lastUrl, setLastUrl] = useState(url);
  if (url !== lastUrl) {
    setLastUrl(url);
    setEditing(false);
  }

  useEffect(() => {
    if (editing) {
      input.current?.focus();
      input.current?.select();
    }
  }, [editing]);

  useWatcher((w) => {
    w.on(actions.focusLocationBar, async (_store, action) => {
      if (action.payload.wind !== ambientWind()) {
        return;
      }
      if (action.payload.tab !== tab) {
        return;
      }
      setEditing(true);
      // already editing: the effect won't run again, select here
      input.current?.select();
    });

    w.on(actions.blurLocationBar, async () => {
      setEditing(false);
    });
  });

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const url = transformUrl(e.currentTarget.value);

      // If the supplied url is external to itch, then
      // open in a new external browser window
      if (isItchioOrigin(url) || ITCH_URL_RE.test(url)) {
        dispatchTabEvolve({ tab, dispatch }, { url, replace: false });
      } else {
        dispatch(actions.openInExternalBrowser({ url }));
      }
      setEditing(false);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setEditing(false);
    }
  };

  return (
    <>
      {loading ? (
        <ToolButton
          icon="stop"
          label="95itch.nav.stop"
          onClick={() => dispatchTabStop({ tab, dispatch })}
        />
      ) : (
        <ToolButton
          icon="refresh"
          label="95itch.nav.refresh"
          onClick={() => dispatchTabReloaded({ tab, dispatch })}
        />
      )}
      <AddressWrapper>
        {editing ? (
          <AddressInput
            className="browser-address"
            type="search"
            ref={input}
            defaultValue={url}
            onKeyDown={onKeyDown}
            onBlur={() => input.current?.setSelectionRange(0, 0)}
          />
        ) : (
          <AddressDiv
            className="browser-address"
            onClick={() => setEditing(true)}
          >
            <Url url={url} />
          </AddressDiv>
        )}
      </AddressWrapper>
    </>
  );
};

interface Props {
  loading: boolean;
  showAddressBar?: boolean;
}

const NavigationBar = ({ loading, showAddressBar }: Props) => {
  const tab = useTab();
  const dispatch = useAppDispatch();
  const canGoBack = useAppSelector(
    (rs) => ambientTab(rs, { tab }).status?.canGoBack
  );
  const canGoForward = useAppSelector(
    (rs) => ambientTab(rs, { tab }).status?.canGoForward
  );

  const showBackHistory = (ev: React.MouseEvent) => {
    const { clientX, clientY } = ev;
    ev.preventDefault();
    dispatchOpenTabBackHistory({ tab, dispatch }, { clientX, clientY });
  };
  const showForwardHistory = (ev: React.MouseEvent) => {
    const { clientX, clientY } = ev;
    ev.preventDefault();
    dispatchOpenTabForwardHistory({ tab, dispatch }, { clientX, clientY });
  };

  return (
    <NavigationBarDiv>
      <ToolButton
        icon="back"
        label="95itch.nav.back"
        disabled={!canGoBack}
        onClick={() => dispatchTabGoBack({ tab, dispatch })}
        onContextMenu={showBackHistory}
      />
      <DropArrow disabled={!canGoBack} onClick={showBackHistory} />
      <ToolButton
        icon="forward"
        label="95itch.nav.forward"
        disabled={!canGoForward}
        onClick={() => dispatchTabGoForward({ tab, dispatch })}
        onContextMenu={showForwardHistory}
      />
      <DropArrow disabled={!canGoForward} onClick={showForwardHistory} />
      {showAddressBar ? <AddressBar loading={loading} /> : null}
    </NavigationBarDiv>
  );
};

export default NavigationBar;
