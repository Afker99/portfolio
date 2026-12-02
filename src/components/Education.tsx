import styled from "styled-components";
import Section from "./Section";
import { H2, H3, P } from "../styles/typography";
import { Calendar, University } from "lucide-react";
import Certificates from "./Certificates";

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const Item = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Span = styled.span`
  display: flex;

  align-items: start;
  gap: 1rem;
  margin-bottom: 1rem;
`;

const IconWrapper = styled.div`
  flex: 0;
  height: 2rem;
  min-width: 2rem;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50px;
  background-color: #f0f0f0;
`;

function Education() {
  return (
    <Section id="education">
      <H2>Education</H2>
      <Content>
        <Item>
          <P $bold>BSc (Hons) Software Engineering (Top-up)</P>
          <P>
            <Span>
              <IconWrapper>
                <University size={16} strokeWidth={1.25} />
              </IconWrapper>
              London South Bank University (Delivered in partnership with BCAS
              Campus, Sri Lanka)
            </Span>
            <Span>
              <IconWrapper>
                <Calendar size={16} strokeWidth={1.25} />
              </IconWrapper>
              2026 - Present (Expected to complete in September 2027)
            </Span>
          </P>
        </Item>

        <Item>
          <P $bold>Higher National Diploma (HND) in Software Engineering</P>
          <P>
            <Span>
              <IconWrapper>
                <University size={16} strokeWidth={1.25} />
              </IconWrapper>
              Pearson BTEC (Delivered in partnership with BCAS Campus, Sri
              Lanka)
            </Span>
            <Span>
              <IconWrapper>
                <Calendar size={16} strokeWidth={1.25} />
              </IconWrapper>
              2024 - 2026
            </Span>
          </P>
        </Item>
      </Content>

      <H3>Courses and certifications</H3>
      <Certificates />
    </Section>
  );
}

export default Education;
