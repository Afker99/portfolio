import styled from "styled-components";

export const StyledFooter = styled.footer`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  color: #555;
  font-size: 0.85rem;
  padding: 2rem 3rem;
  margin-top: 8rem;
  border-top: #e1e1e1 1px solid;
  font-weight: 300;
  a {
    text-decoration: underline;
    text-underline-offset: 3px;
    color: #555;
  }
  @media (max-width: 600px) {
    flex-direction: column;
    gap: 12px;
    padding-top: 48px;
  }
`;

function Footer() {
  return (
    <StyledFooter>
      <span>Gampola, Sri Lanka</span>
      <span>Afker Hussaindeen</span>
      <span>
        <a href="https://www.linkedin.com/in/afker/" target="_blank" rel="noreferrer">
          LinkedIn
        </a>{" "}
        |{" "}
        <a href="https://github.com/Afker99" target="_blank" rel="noreferrer">
          Github
        </a>
      </span>
    </StyledFooter>
  );
}

export default Footer;
