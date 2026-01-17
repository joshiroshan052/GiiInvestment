import api from "./axios";
import { clearTokens, setTokens } from "./token";

export const adminLogin = async (payload) => {
  const { data } = await api.post("/admin-login", payload);

  setTokens({
    access: data.access,
    refresh: data.refresh,
  });

  return data;
};

export const adminLogout = () => {
  clearTokens();
  window.location.href = "/admin/login";
};
