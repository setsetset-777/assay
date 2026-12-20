import { drizzle, NodePgDatabase } from "drizzle-orm/node-postgres";
import relations from "./schemas/relations";

interface InitProps {
  url: string;
}

export let db: NodePgDatabase<typeof relations>;

export const init = ({ url }: InitProps) => {
  db = drizzle(url, {
    relations,
  });
  return db;
};

export type Database = ReturnType<typeof init>;
