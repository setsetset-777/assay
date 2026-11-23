export { createAuth } from "./auth";

import { drizzle } from "drizzle-orm/node-postgres";

interface InitProps {
  url: string;
}

export const init = ({ url }: InitProps) => {
  return drizzle(url);
};

export type Database = ReturnType<typeof init>;
