import classNames from "classnames";
import { LocalizedString } from "common/types";
import React from "react";
import Icon from "renderer/basics/Icon";
import styled, * as styles from "renderer/styles";

const Label = styled.div`
  ${styles.singleLine};
`;

const ButtonStyled = styled.button`
  ${styles.resetButton};
  ${styles.singleLine};
  transition: all 0.2s;

  font-size: ${(props) => props.theme.fontSizes.baseText};
  font-weight: bold;
  padding: 4px 10px;

  border: 0;
  border-radius: 0;

  ${styles.secondaryButtonSurface};

  /* 95itch: raised Win95 button */
  box-shadow: inset -1px -1px #000000, inset 1px 1px #ffffff,
    inset -2px -2px #808080, inset 2px 2px #dfdfdf;

  min-height: 38px;
  min-width: 7em;

  &:hover:not(:disabled) {
    cursor: pointer;
  }

  &:active:not(:disabled) {
    box-shadow: inset -1px -1px #ffffff, inset 1px 1px #000000,
      inset -2px -2px #dfdfdf, inset 2px 2px #808080;
    padding: 5px 9px 3px 11px;
  }

  &.primary {
    color: #000000;
    outline: 1px solid #000000;
    outline-offset: -1px;
  }

  &.fat {
    font-size: ${(props) => props.theme.fontSizes.huge};
    padding: 16px 80px;
  }

  &.wide {
    min-width: 160px;
    justify-content: center;
    font-size: ${(props) => props.theme.fontSizes.large};
    padding-top: 14px;
    padding-bottom: 14px;
    padding-left: 20px;
    padding-right: 20px;
  }

  &:disabled {
    color: #808080;
    text-shadow: 1px 1px #ffffff;
    cursor: not-allowed;
  }

  &.translucent {
    background: none !important;
    border: none !important;
    box-shadow: none !important;
  }

  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 8px;

  &.wide {
    gap: 12px;
  }
`;

interface Props {
  className?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  primary?: boolean;
  hint?: LocalizedString;
  icon?: string;
  iconComponent?: JSX.Element;
  label?: JSX.Element | string;
  wide?: boolean;
  fat?: boolean;
  disabled?: boolean;
  id?: string;
  translucent?: boolean;
  type?: "button" | "submit" | "reset";
  children?: React.ReactNode;
}

const Button = ({
  className,
  primary,
  fat,
  icon,
  iconComponent,
  label,
  hint,
  wide,
  disabled,
  translucent,
  onClick,
  type = "button",
  children,
  ...restProps
}: Props) => {
  return (
    <ButtonStyled
      type={type}
      disabled={disabled}
      onClick={onClick}
      data-rh={hint ? JSON.stringify(hint) : null}
      data-rh-at="top"
      className={classNames(className, {
        primary,
        wide,
        fat,
        translucent,
      })}
      {...restProps}
    >
      {iconComponent ? iconComponent : icon ? <Icon icon={icon} /> : null}
      {label ? <Label>{label}</Label> : null}
      {children}
    </ButtonStyled>
  );
};

export default React.memo(Button);
