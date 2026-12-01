import { Link } from "react-router-dom";
import styled from "styled-components";
import { H1 } from "../styles/typography";

const NotFound = styled.main`
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  gap: 16px;
  
  a {
    color: #141414;
  }
`;

function PageNotFound() {
  return (
    <NotFound>
      <H1>Page not found</H1>
      <Link to="/">Return home</Link>
    </NotFound>
  );
}

export default PageNotFound;
