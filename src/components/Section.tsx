import styled from "styled-components";

const StyledSection = styled.div`
  margin-top: 8rem;
  scroll-margin-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 2.25rem;
  @media (max-width: 600px) {
    margin-top: 88px;
  }
`;

interface SectionProps {
  children: React.ReactNode;
  id: string;
}

function Section({ children, id }: SectionProps) {
  return <StyledSection id={id}>{children}</StyledSection>;
}

export default Section;
