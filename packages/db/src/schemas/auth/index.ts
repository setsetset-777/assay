import * as generated from "./generated";

const { authRelations: relations, ...authTables } = generated;

export const schema = {
  ...authTables,
};

export const authSchema = schema;
export const authRelations = relations;
