import styled from "styled-components";
import { H2, H3, P } from "../styles/typography";
import TypeSCript from "../assets/ts.png";
import React from "../assets/react.svg";
import Redux from "../assets/redux.png";
import ReactRouter from "../assets/react-router.png";
import ReactQuery from "../assets/react-query.png";
import TailwindCSS from "../assets/tailwindcss.svg";
import Sass from "../assets/sass.png";
import StyledComponent from "../assets/styled-components.png";
import Button from "./Button";
import Section from "./Section";
import CV from "../assets/afker-cv.pdf";
// const Section = styled.section`
//   margin-top: 128px;
//   scroll-margin-top: 32px;

//   @media (max-width: 600px) {
//     margin-top: 88px;
//   }

// `;

const AboutColumns = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 70px;
  color: #555;
  font-size: 15px;
  line-height: 1.62;

  p {
    margin: 0;
  }

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;

const Center = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 62px;
`;

const Stack = styled.div`
  display: flex;
  gap: 50px;
  flex-wrap: wrap;
  align-items: center;
  span {
    width: 76px;
    height: 64px;
    border-radius: 18px;
    background: #efefef;
    display: grid;
    place-items: center;
    color: #555;
    font-size: 12px;
    text-align: center;
    padding: 8px;
  }
`;

const Img = styled.img`
  width: auto;
  height: ${(props) => {
    switch (props.height) {
      case "small":
        return "25px";
      case "medium":
        return "50px";
      case "large":
        return "80px";
      default:
        return "50px";
    }
  }};
  @media (max-width: 600px) {
    height: ${(props) => {
      switch (props.height) {
        case "small":
          return "20px";
        case "medium":
          return "40px";
        case "large":
          return "75px";
        default:
          return "40px";
      }
    }};
  }
`;

function About() {
  return (
    <Section id="about">
      <H2>About me</H2>

      <AboutColumns>
        <P>
          I’m a passionate Frontend Developer focused on building modern,
          responsive, and user-friendly web experiences. With a background in
          visual design and a growing expertise in frontend development, I bring
          together an eye for detail and a problem-solving mindset to create
          interfaces that are both visually appealing and functional.
        </P>
        <P>
          Currently pursuing a BSc in Software Engineering at London South Bank
          University, developing my skills in React, TypeScript, JavaScript, and
          modern frontend technologies. I enjoy turning ideas into practical
          digital experiences, exploring new technologies, and continuously
          improving my approach to writing clean, maintainable code.
        </P>
      </AboutColumns>

      <H3>My tech stack</H3>

      <Stack>
        <Img src={TypeSCript} alt="TypeScript" height="medium" />
        <Img src={React} alt="ReactJS" height="medium" />
        <Img src={Redux} alt="Redux" height="medium" />
        <Img src={ReactRouter} alt="React Router" height="small" />
        <Img src={ReactQuery} alt="React Query" height="large" />
        <Img src={TailwindCSS} alt="Tailwind CSS" height="medium" />
        <Img src={Sass} alt="SASS" height="medium" />
        <Img src={StyledComponent} alt="Styled Component" height="medium" />
      </Stack>

      <Center>
        <Button href={CV} isDownload>
          Download my CV
        </Button>
      </Center>
    </Section>
  );
}

export default About;
