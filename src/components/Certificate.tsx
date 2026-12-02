import styled from "styled-components";
import { Certificate as CertificateIcon } from "lucide-react";
import { A, P } from "../styles/typography";
import { Certificate as CertificateType } from "../types";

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

function Certificate({ certificate }: { certificate: CertificateType }) {
  const { name, platform, certificateLink } = certificate;
  return (
    <CertificateItem>
      <IconWrapper>
        <CertificateIcon size={16} strokeWidth={1.25} />
      </IconWrapper>
      <div>
        <P $bold>{name}</P>
        <Light>{platform}</Light>
        <A href={certificateLink} target="_blank">
          View certificate
        </A>
      </div>
    </CertificateItem>
  );
}

export default Certificate;
