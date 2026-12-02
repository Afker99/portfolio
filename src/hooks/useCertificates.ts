import { useQuery } from "@tanstack/react-query";
import { getCertificates } from "../services/apiCertificates";

export function useCertificates() {
  const { isLoading, data, error } = useQuery({
    queryKey: ["certificates"],
    queryFn: getCertificates,
  });

  return { isLoading, data, error };
}
