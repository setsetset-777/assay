export const api = async (slug: string) => {
  return fetch(`/api${slug}`);
};
