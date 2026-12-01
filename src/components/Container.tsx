import styled from "styled-components";

export const StyledContainer = styled.div`
  width: min(100% - 48px, 1008px);
  margin-inline: auto;
  padding-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 5rem;

  @media (max-width: 600px) {
    width: min(100% - 40px, 1008px);
    gap: 3rem;
  }

`;

interface ContainerProps {
  children: React.ReactNode;
}

function Container({ children }: ContainerProps) {
  return <StyledContainer>{children}</StyledContainer>;
}

export default Container;
