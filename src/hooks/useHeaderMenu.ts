import { useQuery } from "@tanstack/react-query";
import { getHeaderMenu } from "../graphql/getHeaderMenu";

interface useGetHeaderMenuProps {
  handles: string[];
  country?: string;
  language?: string;
}

export const useGetHeaderMenu = ({
  handles,
  country,
  language,
}: useGetHeaderMenuProps) => {
  return useQuery({
    queryKey: ["get_header_menu", handles, country, language],
    queryFn: () => getHeaderMenu(handles, country, language),
  });
};
