import { db } from "../../db";

export const hasUsers = async (): Promise<boolean> => {
  const users = await db.query.users.findMany();
  return users.length > 0;
};
