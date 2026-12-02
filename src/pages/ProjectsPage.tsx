import { useLocation } from "react-router-dom";
import styled from "styled-components";
import Container from "../components/Container";
import Footer from "../components/Footer";
import { ProjectCard } from "../components/ProjectCard";
import Button from "../components/Button";

import { H1, P } from "../styles/typography";

import { useProjects } from "../hooks/useProjects";
import { Project } from "../types";
import { ArrowLeft } from "lucide-react";
import Loader from "../components/Loader";
import FullPage from "../components/FullPage";

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 38px 24px;
  @media (max-width: 760px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 30px;
  }
`;
export function ProjectsPage() {
  const { projects, isLoading, error } = useProjects();
  const location = useLocation();
  const backTo = (location.state as { from?: string } | null)?.from ?? "/";
  return (
    <FullPage>
      <Container>
        <Button variant="secondary" to={backTo} hasIcon={true} size="small">
          <ArrowLeft size={16} />
          <span>Go back</span>
        </Button>

        <H1>My Projects</H1>

        {error ? (
          <P $bold>{error.message}</P>
        ) : isLoading ? (
          <Loader />
        ) : (
          <Grid>
            {projects?.map((p: Project) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </Grid>
        )}
      </Container>
      <Footer />
    </FullPage>
  );
}
