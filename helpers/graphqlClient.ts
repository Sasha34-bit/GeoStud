import { GraphQLClient } from "graphql-request";

export const GRAPHQL_HTTP_ENDPOINT = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT ?? "http://localhost:8000/graphql";

const inferWsEndpoint = () => {
  if (process.env.NEXT_PUBLIC_GRAPHQL_WS_ENDPOINT) {
    return process.env.NEXT_PUBLIC_GRAPHQL_WS_ENDPOINT;
  }
  if (GRAPHQL_HTTP_ENDPOINT.startsWith("https://")) {
    return GRAPHQL_HTTP_ENDPOINT.replace("https://", "wss://");
  }
  if (GRAPHQL_HTTP_ENDPOINT.startsWith("http://")) {
    return GRAPHQL_HTTP_ENDPOINT.replace("http://", "ws://");
  }
  return GRAPHQL_HTTP_ENDPOINT;
};

export const GRAPHQL_WS_ENDPOINT = inferWsEndpoint();

export const graphqlClient = new GraphQLClient(GRAPHQL_HTTP_ENDPOINT, {
  credentials: "include",
  mode: "cors",
  fetch: typeof window === "undefined" ? undefined : fetch,
});
