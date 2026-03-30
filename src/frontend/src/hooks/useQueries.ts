import { useQuery } from "@tanstack/react-query";
import type { Game } from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllGames() {
  const { actor, isFetching } = useActor();
  return useQuery<Game[]>({
    queryKey: ["games"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllGames();
    },
    enabled: !!actor && !isFetching,
  });
}
