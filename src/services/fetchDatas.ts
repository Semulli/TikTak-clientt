import api from "../services/api";
import { UserFormData } from "@/interface";

export const getCategories = async () => {
  try {
    const res = await api.get("/categories");
    console.log(res.data.data);
    return res.data.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};

export const getProducts = async (search?: string, category_id?: number) => {
  try {
    const params = new URLSearchParams();
    if (search) params.append("search", search);
    if (category_id) params.append("category_id", String(category_id));

    const res = await api.get(`/products?${params.toString()}`);
    return res.data.data;
  } catch (error) {
    console.error(error);
  }
};

export const getProductsById = async (id: number) => {
  try {
    const res = await api.get(`/products/${id}`);
    return res.data.data;
  } catch (error) {
    console.log(error);
  }
};

//basket

export const addProducts = async (id: number) => {
  try {
    const res = await api.post(`basket/${id}/add`);
    console.log(await res.data.data);
    return res.data.data;
  } catch (error) {
    console.log(error);
  }
};

export const getBasketData = async () => {
  try {
    const res = await api.get("/basket");
    return res.data.data;
  } catch (error) {
    console.log(error);
  }
};

export const removeProduct = async (id: number) => {
  try {
    const res = await api.delete(`/basket/${id}/remove-all`);
    return res.data.data;
  } catch (error) {
    console.error("Remove product error", error);
    throw error;
  }
};

export const removeAllProducts = async () => {
  try {
    const res = await api.delete("/basket/clear");
    return res.data.data;
  } catch (error) {
    console.log(error);
  }
};

export const removeOneProducts = async (id: number) => {
  try {
    const res = await api.post(`/basket/${id}/remove`);
    return res.data.data;
  } catch (error) {
    console.log(error);
  }
};

// profile

export const getProfile = async () => {
  try {
    const response = await api.get("/profile");
    return response.data.data;
  } catch (err) {
    console.log(err);
    throw err;
  }
};
export const updateProfile = async (data: UserFormData) => {
  try {
    const response = await api.put("/profile", data);
    return response.data.data;
  } catch (err) {
    console.error(err);
    throw err;
  }
};

export const uploadFile = async (file: File): Promise<{ url: string }> => {
  const formData = new FormData();
  formData.append("file", file);

  try {
    const response = await api.post("/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    const url = response.data.data.url;

    if (!url) {
      throw new Error("URL boş gəldi");
    }

    return { url };
  } catch (error) {
    console.error("Upload failed:", error);
    throw error;
  }
};

//favorites

export const addFavorites = async (id: number) => {
  try {
    const res = await api.post(`/products/${id}/favorite`);
    return res.data.data;
  } catch (error) {
    console.log(error);
  }
};

export const getFavorites = async () => {
  try {
    const res = await api.get("/products/favorites");
    return res.data.data;
  } catch (error) {
    console.log(error);
  }
};

//companies

export const getCampaigns = async () => {
  try {
    const res = await api.get("/campaigns");
    return res.data.data;
  } catch (error) {
    console.log(error);
  }
};
