import styled, { css } from "styled-components";
import { Tech as TechInterface } from "../types";

const stack: TechInterface[] = [
  {
    tech: "sass",
    textColor: "#CD669A",
    bgColor: "#FDE3F0",
  },
  {
    tech: "styled-components",
    textColor: "#2F2F2F",
    bgColor: "#F2F2F2",
  },
  {
    tech: "react-router",
    textColor: "#F44250",
    bgColor: "#FEE4E6",
  },
  {
    tech: "redux",
    textColor: "#7649BB",
    bgColor: "#EFE8FB",
  },
  {
    tech: "react",
    textColor: "#61DAFB",
    bgColor: "#E3F7FC",
  },
  {
    tech: "tailwindcss",
    textColor: "#38BDF8",
    bgColor: "#E0F2FA",
  },
  {
    tech: "typescript",
    textColor: "#3178C6",
    bgColor: "#E0EDFC",
  },
  {
    tech: "react-query",
    textColor: "#FF4154",
    bgColor: "#FFEAEC",
  },
  {
    tech: "css-modules",
    textColor: "#2F2F2F",
    bgColor: "#F2F2F2",
  },
  {
    tech: "css",
    textColor: "#0075C0",
    bgColor: "#E0F2FD",
  },
  {
    tech: "javascript",
    textColor: "#F0DB4F",
    bgColor: "#FDF9DC",
  },
];

const StyledTech = styled.div<{ $tech: string }>`
  font-size: 0.75rem;
  padding: 0.35rem 0.55rem 0.35rem 0.5rem;
  border-radius: 1rem;

  display: flex;
  align-items: center;
  gap: 0.25rem;

  ${(props) => {
    const { textColor, bgColor } = stack.find((el) => el.tech === props.$tech)!;
    return css`
      color: ${textColor};
      background-color: ${bgColor};
    `;
  }}
`;

const StyledImg = styled.img`
  width: 1rem;
  height: 1rem;
  border-radius: 1rem;
  object-fit: cover;
`;

const images = import.meta.glob("../assets/*.png", {
  eager: true,
  import: "default",
});

function Tech({ children }: { children: string }) {
  const imageSrc = children.toLowerCase()?.replace(" ", "-");
  const image = images[`../assets/${imageSrc}-icon.png`];

  return (
    <StyledTech $tech={imageSrc}>
      <StyledImg src={image as string} /> {children}
    </StyledTech>
  );
}

export default Tech;
