import { eq } from "drizzle-orm";
import { db } from "../..";
import { forms } from "../../schemas/app";
import type { Form } from "../../schemas/types";

export const insertForm = async (body: Form) => {
  return db.insert(forms).values(body).returning({ insertedId: forms.id });
};

export const selectFormById = async (id: string) => {
  return (await db.select().from(forms).where(eq(forms.id, id)))[0];
};

export const selectForms = async () => {
  return await db.select().from(forms);
};
