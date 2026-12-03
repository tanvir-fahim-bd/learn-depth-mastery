export type Role = "admin" | "agent" | "user";

export const USER_ROLE = {
  ADMIN: "admin",
  AGENT: "agent",
  USER: "user"
} as const;
