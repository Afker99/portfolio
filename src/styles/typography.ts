import styled, { css } from "styled-components";

export const H1 = styled.h1`
  font-size: 2rem;
  font-weight: 500;
  letter-spacing: -1.7px;
  margin: 0;
  line-height: 1.15;
  @media (max-width: 600px) {
    font-size: 1.5rem;
  }
`;

export const H2 = styled.h2`
  font-size: 1.5rem;
  font-weight: 500;
  letter-spacing: -1px;
  margin: 0;
  line-height: 1.15;
  @media (max-width: 600px) {
    font-size: 1.25rem;
  }
`;

export const H3 = styled.h3`
  font-size: 1.25rem;
  font-weight: 500;
  letter-spacing: -0.5px;
  margin: 0;
  line-height: 1.15;
  @media (max-width: 600px) {
    font-size: 1.15rem;
  }
`;

export const P = styled.p<{ $bold?: boolean }>`
  font-size: 1rem;
  color: #555555;
  line-height: 1.5;
  margin: 0;
  font-weight: 300;
  ${(props) =>
    props.$bold &&
    css`
      color: #3b3b3b;
      font-weight: 500;
    `}
`;

export const A = styled.a`
  font-size: 1rem;
  color: #555555;
  font-weight: 300;
`;
