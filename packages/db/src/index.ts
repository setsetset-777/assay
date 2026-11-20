import { drizzle } from "drizzle-orm/node-postgres";

interface InitProps {
  url: string;
}

export const init = ({ url }: InitProps) => {
  const db = drizzle(url);
};
