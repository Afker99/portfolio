import styled from "styled-components";

const StyledFullPage = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

function FullPage({ children }: { children: React.ReactNode }) {
  return <StyledFullPage>{children}</StyledFullPage>;
}

export default FullPage;
