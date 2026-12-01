import styled from "styled-components";
import Section from "./Section";
import { A, H2, H3, P } from "../styles/typography";
import { Calendar, Certificate, University } from "lucide-react";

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
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
`;

const IconWrapper = styled.div`
  height: 2rem;
  width: 2rem;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50px;
  background-color: #f0f0f0;
`;

const CertificateList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const CertificateItem = styled.div`
  display: flex;
  gap: 1rem;
`;

const Light = styled.span`
  display: block;
  color: #555555;
  font-weight: 300;
  font-size: 0.9rem;
  margin: 0.25rem 0 0.75rem 0;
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
      <CertificateList>
        <CertificateItem>
          <IconWrapper>
            <Certificate size={16} strokeWidth={1.25} />
          </IconWrapper>
          <div>
            <P $bold>
              The Complete JavaScript Course 2025: From Zero to Expert!{" "}
            </P>
            <Light>Udemy</Light>
            <A
              href="https://www.udemy.com/certificate/UC-143dc686-16b7-4793-bd57-63256dab06ba/"
              target="_blank"
            >
              View certificate
            </A>
          </div>
        </CertificateItem>

        <CertificateItem>
          <IconWrapper>
            <Certificate size={16} strokeWidth={1.25} />
          </IconWrapper>
          <div>
            <P $bold>Mastering TypeScript - 2026 Edition</P>
            <Light>Udemy</Light>
            <A
              href="https://www.udemy.com/certificate/UC-020bc01d-3873-429b-803c-764280d7161a/"
              target="_blank"
            >
              View certificate
            </A>
          </div>
        </CertificateItem>

        <CertificateItem>
          <IconWrapper>
            <Certificate size={16} strokeWidth={1.25} />
          </IconWrapper>
          <div>
            <P $bold>
              Advanced CSS and Sass: Flexbox, Grid, Animations and More!
            </P>
            <Light>Udemy</Light>
            <A
              href="https://www.udemy.com/certificate/UC-e7a3d0ce-323f-4691-a12b-e3ff4609a4eb/"
              target="_blank"
            >
              View certificate
            </A>
          </div>
        </CertificateItem>
      </CertificateList>
    </Section>
  );
}

export default Education;
