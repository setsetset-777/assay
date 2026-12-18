import { drizzle } from "drizzle-orm/node-postgres";
import relations from "./schemas/relations";
export { authSchema } from "./schemas/auth";
export { users } from "./schemas";
export * from "./schemas/types";

interface InitProps {
  url: string;
}

export const init = ({ url }: InitProps) => {
  return drizzle(url, {
    relations: { ...relations },
  });
};

export type Database = ReturnType<typeof init>;
