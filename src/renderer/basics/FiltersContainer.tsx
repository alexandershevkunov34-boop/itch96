import classNames from "classnames";
import React from "react";
import NavigationBar from "renderer/basics/NavigationBar";
import styled, { animations } from "renderer/styles";

export const filtersContainerHeight = 54;

export const FiltersContainerDiv = styled.section`
  display: flex;
  align-items: center;
  gap: 8px;
  /* keeps content clear of the loading bar pinned to the bottom edge */
  padding-bottom: 2px;
  width: 100%;
  overflow: hidden;
  background: ${(props) => props.theme.sidebarBackground};
  /* 95itch: toolbar with a thin groove under it */
  border-bottom: 1px solid #808080;
  box-shadow: 0 1px #ffffff;
  flex-shrink: 0;
  padding-left: 10px;
  padding-right: 10px;
  height: ${filtersContainerHeight}px;

  position: relative;

  &.loading {
    &::after {
      position: absolute;
      bottom: 0px;
      content: " ";
      width: 100%;
      height: 2px;
      background: ${(props) => props.theme.accent};
      animation: ${animations.lineSpinner} 2s ease-in-out infinite;
    }
  }
`;

interface Props {
  loading: boolean;
  children?: JSX.Element | JSX.Element[] | null;
  className?: string;
  hideAddressBar?: boolean;
}

const FiltersContainer = ({
  loading,
  children,
  className,
  hideAddressBar,
}: Props) => {
  return (
    <FiltersContainerDiv className={classNames(className, { loading })}>
      <NavigationBar loading={loading} showAddressBar={!hideAddressBar} />
      {children}
    </FiltersContainerDiv>
  );
};

export default React.memo(FiltersContainer);
