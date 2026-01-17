import { create } from "zustand";
import { devtools } from "zustand/middleware";

const useSiteStore = create(
  devtools(
    (set, get) => ({
      siteSettings: [],
      loading: false,
      error: null,

      setSiteSettings: (siteSettings) =>
        set({ siteSettings }, false, "setSiteSettings"),

      setLoading: (loading) => set({ loading }, false, "setLoading"),

      setError: (error) => set({ error }, false, "setError"),

      initializeStore: (siteSettings) =>
        set({ siteSettings }, false, "initializeStore"),
      reset: () =>
        set({ siteSettings: [], loading: false, error: null }, false, "reset"),
    }),
    { name: "SiteStore" },
  ),
);

export default useSiteStore;
