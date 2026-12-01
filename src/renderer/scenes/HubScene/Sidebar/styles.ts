import styled from "renderer/styles";

export const SidebarSection = styled.div`
  color: ${(props) => props.theme.ternaryText};

  padding-left: 14px;
  margin: 12px 0;

  display: flex;
  flex-shrink: 0;
  align-items: center;

  a {
    text-decoration: none;
    font-size: 19px;
    padding: 5px 10px 5px 6px;
    margin-left: -6px;
    min-width: 190px;
    color: ${(props) => props.theme.secondaryText};
    &:hover {
      color: ${(props) => props.theme.secondaryTextHover};
    }

    &.active {
      color: ${(props) => props.theme.baseText};
      font-weight: 400;
      /* sunken Win95 selection box */
      box-shadow: inset -1px -1px #ffffff, inset 1px 1px #808080,
        inset -2px -2px #dfdfdf, inset 2px 2px #000000;
    }

    display: flex;
    align-items: center;
    gap: 0.6em;

    .icon {
      font-size: 140%;
    }
  }
`;

export const SidebarHeading = styled.span`
  text-transform: uppercase;
  font-weight: bold;
`;
