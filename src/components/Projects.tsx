import styled from "styled-components";
import { ProjectCard } from "./ProjectCard";
import { useProjects } from "../hooks/useProjects";

import { H2, P } from "../styles/typography";
import { Project } from "../types";
import Button from "./Button";
import Section from "./Section";

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 36px 24px;
  @media (max-width: 760px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 30px;
  }
`;

const Center = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 1.5rem;
`;

// const TextButton = styled(Link)`
//   display: inline-flex;
//   padding: 16px 25px;
//   border-radius: 22px;
//   background: #141414;
//   color: #fff;
//   text-decoration: none;
//   font-size: 15px;
// `;

function Projects() {
  const { projects, isLoading } = useProjects();

  return (
    <Section id="projects">
      <H2>Recent projects</H2>
      {isLoading ? (
        <P>I am fetching my projcets for you. Hold tight!!!</P>
      ) : (
        <>
          <Grid>
            {projects
              ?.filter((project: Project) => project.priority === "yes")
              .map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
          </Grid>
          <Center>
            <Button to="/projects">View all projects</Button>
          </Center>
        </>
      )}
    </Section>
  );
}

export default Projects;
