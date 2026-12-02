import styled from "styled-components";
import { useCertificates } from "../hooks/useCertificates";
import Certificate from "./Certificate";
import { P } from "../styles/typography";
import Loader from "./Loader";

const CertificateList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

function Certificates() {
  const { isLoading, data: certificates, error } = useCertificates();

  if (error) return <P $bold>{error.message}</P>;
  if (isLoading) return <Loader />;

  return (
    <CertificateList>
      {certificates?.map((certificate) => (
        <Certificate certificate={certificate} />
      ))}
    </CertificateList>
  );
}

export default Certificates;
