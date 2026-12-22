import { useRouteContext } from "@tanstack/react-router";

export default function useSession() {
  const { session } = useRouteContext({ from: "/_app" });
  console.log(session);
  return session;
}
