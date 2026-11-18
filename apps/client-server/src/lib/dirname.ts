import path from "path";
import url from "url";

export const dirname = (metaUrl: string) => {
  const __filename = url.fileURLToPath(metaUrl);
  const __dirname = path.dirname(__filename);
  return __dirname;
};

export const dirapp = path.resolve(dirname(import.meta.url), "../..");
