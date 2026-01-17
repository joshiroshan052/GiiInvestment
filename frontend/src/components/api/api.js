import api from "./axios";

export const getSiteSettings = async () => {
  try {
    const response = await api.get("site-settings/");
    return response.data;
  } catch (error) {
    console.error("Couldn't fetch site settings:", error);
    throw error;
  }
};

export const createSiteSettings = async (data) => {
  try {
    const response = await api.post("site-settings/", data, {
      headers: {
        "Content-Type": undefined,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Couldn't create site settings:", error);
    throw error;
  }
};

export const updateSiteSettings = async (id, data) => {
  try {
    const response = await api.patch(`site-settings/${id}/`, data, {
      headers: { "Content-Type": undefined },
    });
    return response.data;
  } catch (error) {
    console.error("Couldn't update site settings:", error);
    throw error;
  }
};

export const deleteSiteSettings = async (id) => {
  try {
    const response = await api.delete(`site-settings/${id}/`);
    return response.data;
  } catch (error) {
    console.error("Couldn't delete site settings:", error);
    throw error;
  }
};

export const getNavigation = async () => {
  try {
    const response = await api.get("navigation/");
    return response.data;
  } catch (error) {
    console.error("Couldn't fetch navigation:", error);
    throw error;
  }
};

export const createNavigation = async (data) => {
  try {
    const response = await api.post("navigation/", data);
    return response.data;
  } catch (error) {
    console.error("Couldn't create navigation:", error);
    throw error;
  }
};

export const updateNavigation = async (id, data) => {
  try {
    const response = await api.patch(`navigation/${id}/`, data, {
      headers: { "Content-Type": undefined },
    });
    return response.data;
  } catch (error) {
    console.error("Couldn't update navigation:", error);
    throw error;
  }
};

export const deleteNavigation = async (id) => {
  try {
    const response = await api.delete(`navigation/${id}/`);
    return response.data;
  } catch (error) {
    console.error("Couldn't delete navigation:", error);
    throw error;
  }
};

export const getNavigationSection = async () => {
  try {
    const response = await api.get("navigation-section/");
    return response.data;
  } catch (error) {
    console.error("Couldn't fetch navigation section:", error);
    throw error;
  }
};

export const getServiceSection = async () => {
  try {
    const response = await api.get("service-section/");
    return response.data;
  } catch (error) {
    console.error("Couldn't fetch service section:", error);
    throw error;
  }
};

export const getSection = async () => {
  try {
    const response = await api.get("service/");
    return response.data;
  } catch (error) {
    console.error("Couldn't fetch services:", error);
    throw error;
  }
};

export const createSection = async (data) => {
  try {
    const response = await api.post("service/", data, {
      headers: { "Content-Type": undefined },
    });
    return response.data;
  } catch (error) {
    console.error("Couldn't create service:", error);
    throw error;
  }
};

export const updateSection = async (id, data) => {
  try {
    const response = await api.patch(`service/${id}/`, data);
    return response.data;
  } catch (error) {
    console.error("Couldn't update service:", error);
    throw error;
  }
};

export const deleteSection = async (id) => {
  try {
    const response = await api.delete(`service/${id}/`);
    return response.data;
  } catch (error) {
    console.error("Couldn't delete service:", error);
    throw error;
  }
};

export const getFAQ = async () => {
  try {
    const response = await api.get("faq/");
    return response.data;
  } catch (error) {
    console.error("Couldn't fetch faq:", error);
    throw error;
  }
};

export const createFAQ = async (data) => {
  try {
    const response = await api.post("faq/", data, {
      headers: { "Content-Type": undefined },
    });
    return response.data;
  } catch (error) {
    console.error("Couldn't create faq:", error);
    throw error;
  }
};

export const updateFAQ = async (id, data) => {
  try {
    const response = await api.patch(`faq/${id}/`, data);
    return response.data;
  } catch (error) {
    console.error("Couldn't update faq:", error);
    throw error;
  }
};

export const deleteFAQ = async (id) => {
  try {
    const response = await api.delete(`faq/${id}/`);
    return response.data;
  } catch (error) {
    console.error("Couldn't delete faq:", error);
    throw error;
  }
};

export const getBlog = async () => {
  try {
    const response = await api.get("blog/");
    return response.data;
  } catch (error) {
    console.error("Couldn't fetch faq:", error);
    throw error;
  }
};

export const createBlog = async (data) => {
  try {
    const response = await api.post("blog/", data, {
      headers: { "Content-Type": undefined },
    });
    return response.data;
  } catch (error) {
    console.error("Couldn't create faq:", error);
    throw error;
  }
};

export const updateBlog = async (id, data) => {
  try {
    const response = await api.patch(`blog/${id}/`, data);
    return response.data;
  } catch (error) {
    console.error("Couldn't update faq:", error);
    throw error;
  }
};

export const deleteBlog = async (id) => {
  try {
    const response = await api.delete(`blog/${id}/`);
    return response.data;
  } catch (error) {
    console.error("Couldn't delete faq:", error);
    throw error;
  }
};

export const getHeroSection = async () => {
  try {
    const response = await api.get("hero-section/");
    return response.data;
  } catch (error) {
    console.error("Couldn't fetch hero sections:", error);
    throw error;
  }
};

export const createHeroSection = async (data) => {
  try {
    const response = await api.post("hero-section/", data, {
      headers: { "Content-Type": undefined },
    });
    return response.data;
  } catch (error) {
    console.error("Couldn't create hero section:", error);
    throw error;
  }
};

export const updateHeroSection = async (id, data) => {
  try {
    const response = await api.patch(`hero-section/${id}/`, data, {
      headers: { "Content-Type": undefined },
    });
    return response.data;
  } catch (error) {
    console.error("Couldn't update hero section:", error);
    throw error;
  }
};

export const deleteHeroSection = async (id) => {
  try {
    const response = await api.delete(`hero-section/${id}/`);
    return response.data;
  } catch (error) {
    console.error("Couldn't delete hero section:", error);
    throw error;
  }
};

export const getUniqueSection = async () => {
  try {
    const response = await api.get("unique-section/");
    return response.data;
  } catch (error) {
    console.error("Couldn't fetch unique section:", error);
    throw error;
  }
};

export const createUniqueSection = async (data) => {
  try {
    const response = await api.post("unique-section/", data, {
      headers: { "Content-Type": undefined },
    });
    return response.data;
  } catch (error) {
    console.error("Couldn't create unique section:", error);
    throw error;
  }
};

export const updateUniqueSection = async (id, data) => {
  try {
    const response = await api.patch(`unique-section/${id}/`, data, {
      headers: { "Content-Type": undefined },
    });
    return response.data;
  } catch (error) {
    console.error("Couldn't update unique section:", error);
    throw error;
  }
};

export const deleteUniqueSection = async (id) => {
  try {
    const response = await api.delete(`unique-section/${id}/`);
    return response.data;
  } catch (error) {
    console.error("Couldn't delete unique section:", error);
    throw error;
  }
};

export const getHomeStatistics = async () => {
  try {
    const response = await api.get("home-statistics/");
    return response.data;
  } catch (error) {
    console.error("Couldn't fetch home statistics:", error);
    throw error;
  }
};

export const createHomeStatistics = async (data) => {
  try {
    const response = await api.post("home-statistics/", data, {
      headers: {
        "Content-Type": undefined,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Couldn't create home statistics:", error);
    throw error;
  }
};

export const updateHomeStatistics = async (id, data) => {
  try {
    const response = await api.patch(`home-statistics/${id}/`, data, {
      headers: {
        "Content-Type": undefined,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Couldn't update home statistics:", error);
    throw error;
  }
};

export const deleteHomeStatistics = async (id) => {
  try {
    const response = await api.delete(`home-statistics/${id}/`);
    return response.data;
  } catch (error) {
    console.error("Couldn't delete home statistics:", error);
    throw error;
  }
};

// Contact API functions
export const getContacts = async () => {
  try {
    const response = await api.get("contact/");
    return response.data;
  } catch (error) {
    console.error("Couldn't fetch contacts:", error);
    throw error;
  }
};

export const createContact = async (data) => {
  try {
    const response = await api.post("contact/", data);
    return response.data;
  } catch (error) {
    console.error("Couldn't create contact:", error);
    throw error;
  }
};

export const updateContact = async (id, data) => {
  try {
    const response = await api.patch(`contact/${id}/`, data);
    return response.data;
  } catch (error) {
    console.error("Couldn't update contact:", error);
    throw error;
  }
};

export const deleteContact = async (id) => {
  try {
    const response = await api.delete(`contact/${id}/`);
    return response.data;
  } catch (error) {
    console.error("Couldn't delete contact:", error);
    throw error;
  }
};
