import { useLocation, useParams } from "react-router-dom";
import styled from "styled-components";
import Container from "../components/Container";
import Footer from "../components/Footer";
import { useProjects } from "../hooks/useProjects";
import { Project } from "../types";
import { ArrowLeft } from "lucide-react";

import Button from "../components/Button";
import { H1, H2, P } from "../styles/typography";

const FullPage = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const Content = styled.main`
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 2rem;
  margin-bottom: 2.5rem;
  @media (max-width: 760px) {
    flex-direction: column;
    gap: 1.75rem;
  }
`;

const Image = styled.div<{ $image?: string | null }>`
  width: 100%;
  aspect-ratio: 504/347;
  border-radius: 0.5rem;
  background: #efefef;
  background-image: ${(props) =>
    props.$image ? `url("${props.$image}")` : "none"};
  background-size: cover;
  background-position: center;
  color: #acacac;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Details = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;

  li {
    color: #555;
    font-size: 15px;
    line-height: 1.6;
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }
  li::before {
    content: "- ";
  }
`;

const Block = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`

const Actions = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 30px;
`;



const Stack = styled.div`
  display: flex;
  flex-direction: row;
  gap: 1rem;
`;

const Tech = styled.div`
  font-size: 0.75rem;
  padding: 0.35rem 0.5rem;
  background-color: #dcdcdc;
  border-radius: 1rem;
`;

export function ProjectPage() {
  const { name } = useParams();
  const location = useLocation();
  const { projects, isLoading } = useProjects();
  const project: Project = projects?.find((item) => item.name === name);
  const backTo =
    (location.state as { from?: string } | null)?.from ?? "/projects";

  return (
    <FullPage>
      <Container>
        <Button variant="secondary" to={backTo} hasIcon={true} size="small">
          <ArrowLeft size={16} />
          <span>Go back</span>
        </Button>

        {isLoading ? (
          <P>Loading...</P>
        ) : !project ? (
          <H1>Project not found</H1>
        ) : (
          <Content>
            <Image $image={project.featuredImage} />

            <Details>
              <Block>
                <H1>{project.name}</H1>
                <P>{project.description}</P>
              </Block>

              <Block>
                {project.features && <H2>Project features</H2>}
                <ul>
                  {project.features?.split(";").map((feature: string) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </Block>

              <Block>
                <H2>Tech Stack</H2>
                <Stack>
                  {project.stack.split(";").map((tech) => (
                    <Tech key={Date.now()}>{tech}</Tech>
                  ))}
                </Stack>
              </Block>

              <Actions>
                <Button href={project.liveSite} target="_blank">
                  Live site
                </Button>
                <Button
                  variant="secondary"
                  href={project.githubRepo}
                  target="_blank"
                >
                  Github repo
                </Button>
              </Actions>
            </Details>
          </Content>
        )}
      </Container>
      <Footer />
    </FullPage>
  );
}
