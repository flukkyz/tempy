export default (endpoint: string) => {
  const api = useRestAPI(endpoint);

  return {
    create: async (body: FormData, type?: FileType) =>
      await useIFetch(`${endpoint}${type ? `/${type}` : ""}`, {
        method: "POST",
        body,
        watch: false,
      }),
    destroy: async (id: number) => await api.destroy(id),
  };
};
