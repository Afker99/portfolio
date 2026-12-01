import Linkedin from "../assets/LinkedIn_icon.svg";
import Github from "../assets/github-icon.svg";
import CV from "../assets/afker-cv.pdf";

import styled from "styled-components";
import Button from "./Button";
import { H1, P } from "../styles/typography";

const StyledHero = styled.section`
  max-width: 43rem;
  margin: 104px auto 0;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  @media (max-width: 600px) {
    margin: 56px auto 0;
  }
`;

const Headshot = styled.div`
  width: 160px;
  height: 160px;
  border-radius: 50%;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const Intro = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const ButtonGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

// const CircleLink = styled.a`
//   width: 50px;
//   height: 50px;
//   border-radius: 50%;
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   background-color: #efefef;
//   text-decoration: none;
//   font-weight: 600;
// `;

const ButtonIcon = styled.img`
  width: 1.5rem;
  height: auto;
`;

function Hero() {
  return (
    <StyledHero>
      <Headshot>
        <img src="/images/afker.png" alt="Afker Hussain" />
      </Headshot>
      <Intro>
        <H1>Hi, I am Afker</H1>
        <P>
          I'm eager to contribute to a collaborative development team, take on
          meaningful challenges, and grow as a developer while creating products
          that make a difference.
        </P>
      </Intro>
      <ButtonGroup>
        <Button href={CV} isDownload>
          Download my CV
        </Button>
        <Button
          href="https://www.linkedin.com/in/afker/"
          aria-label="LinkedIn"
          target="_blank"
          variant="secondary"
          onlyIcon
        >
          <ButtonIcon src={Linkedin} />
        </Button>
        <Button
          href="https://github.com/afker99"
          aria-label="GitHub"
          target="_blank"
          variant="secondary"
          onlyIcon
        >
          <ButtonIcon src={Github} />
        </Button>
      </ButtonGroup>
    </StyledHero>
  );
}

export default Hero;
