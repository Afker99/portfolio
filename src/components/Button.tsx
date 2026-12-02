import { Link } from "react-router-dom";
import styled, { css } from "styled-components";

const StyledButtonA = styled.a<{ $variant: string; $onlyIcon: boolean }>`
  display: inline-block;
  padding: 1rem 24px;
  border-radius: 3rem;
  text-decoration: none;
  font-size: 16px;
  transition: all 0.2s;
  ${(props) => {
    switch (props.$variant) {
      case "primary":
        return css`
          color: #fff;
          background-color: #141414;
        `;

      case "secondary":
        return css`
          color: #141414;
          background-color: #efefef;
        `;
    }
  }}

  ${(props) =>
    props.$onlyIcon &&
    css`
      width: 50px;
      height: 50px;
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
    `}

  &:hover {
    transform: translateY(-2px);
  }
`;

const StyledButton = styled(Link)<{
  $variant: string;
  $hasIcon: boolean;
  $size: string;
}>`
  display: inline-block;
  padding: 1rem 1.5rem;
  border-radius: 3rem;
  text-decoration: none;
  color: #fff;
  background-color: #141414;
  font-size: 1rem;
  transition: all 0.2s;
  &:hover {
    transform: translateY(-2px);
  }

  ${(props) => {
    switch (props.$variant) {
      case "primary":
        return css`
          color: #fff;
          background-color: #141414;
        `;

      case "secondary":
        return css`
          color: #141414;
          background-color: #efefef;
        `;
    }
  }}

  ${(props) =>
    props.$hasIcon &&
    css`
      display: flex;
      width: fit-content;
      gap: 0.5rem;
      align-items: center;
    `}

  ${(props) =>
    props.$size === "small" &&
    css`
      padding: 0.75rem 1rem;
      font-size: 0.85rem;
    `}
`;

interface ButtonProps {
  children: React.ReactNode;
  variant?: string;
  href?: string;
  isDownload?: boolean;
  to?: string;
  onlyIcon?: boolean;
  target?: string;
  hasIcon?: boolean;
  size?: string;
}

function Button({
  children,
  variant = "primary",
  href,
  isDownload,
  to,
  onlyIcon,
  target,
  hasIcon = false,
  size = "normal",
}: ButtonProps) {
  if (isDownload)
    return (
      <StyledButtonA href={href} $variant={variant} $onlyIcon={false} download>
        {children}
      </StyledButtonA>
    );

  if (onlyIcon)
    return (
      <StyledButtonA href={href} $variant={variant} target={target} $onlyIcon>
        {children}
      </StyledButtonA>
    );

  if (to)
    return (
      <StyledButton $variant={variant} $hasIcon={hasIcon} $size={size} to={to}>
        {children}
      </StyledButton>
    );

  return (
    <StyledButtonA
      $variant={variant}
      $onlyIcon={false}
      href={href}
      target={target}
    >
      {children}
    </StyledButtonA>
  );
}

export default Button;
