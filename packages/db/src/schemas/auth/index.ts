import * as generated from "./generated";

const { authRelations: generatedAuthrelations, ...authTables } = generated;

export const schema = {
  ...authTables,
};

export const authSchema = schema;
export const authRelations = {
  ...generatedAuthrelations,
};

export const users = authTables.users;
