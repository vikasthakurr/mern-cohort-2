import { useQuery } from "@tanstack/react-query";
import { fetchTeam } from "../api/team.js";

export function useTeam() {
  return useQuery({
    queryKey: ["team"],
    queryFn: fetchTeam,
    staleTime: 1000 * 60,
  });
}
