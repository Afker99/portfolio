import { Link, useLocation } from "react-router-dom";
import styled from "styled-components";
import type { Project } from "../types";
import { H3, P } from "../styles/typography";
import { Image as ImageIcon } from "lucide-react";

const CardLink = styled(Link)`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  text-decoration: none;
  min-width: 0;
  color: inherit;
`;

const Image = styled.div<{ $image?: string | null }>`
  width: 100%;
  aspect-ratio: 320 / 230;
  border-radius: 0.5rem;
  background-color: #efefef;
  background-image: ${({ $image }) => ($image ? `url("${$image}")` : "none")};
  background-size: cover;
  background-position: center;
  transition: transform 180ms ease;
  color: #acacac;
  display: flex;
  justify-content: center;
  align-items: center;
  
  ${CardLink}:hover & {
    transform: translateY(-3px);
  }
`;

const CardContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`

export function ProjectCard({ project }: { project: Project }) {
  const location = useLocation();
  return (
    <CardLink
      to={`/projects/${project.name}`}
      state={{ from: location.pathname }}
      aria-label={`View ${project.name}`}
    >
      <Image $image={project.thumbnail}>
        {!project.featuredImage && <ImageIcon size={40} />}
      </Image>
      <CardContent>
        <H3>{project.name}</H3>
        <P>{project.shortDesc}</P>
      </CardContent>
    </CardLink>
  );
}
