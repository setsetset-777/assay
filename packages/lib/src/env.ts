export function env(key: string, defaultValue?: string) {
  const envVar = process.env[key];
  if (!envVar) {
    if (defaultValue) return defaultValue;
    throw new Error(`Env variable ${key} is required`);
  }
  return envVar;
}
