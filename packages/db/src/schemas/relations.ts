import { authRelations } from "./auth";
import { relations as appRelations } from "./app";
import { relations as clientpRelations } from "./app";

export default { ...authRelations, ...appRelations, ...clientpRelations };
