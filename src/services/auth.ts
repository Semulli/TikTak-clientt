import axios from "axios";

const API_BASE_URL = "https://api.sarkhanrahimli.dev/api/tiktak";

export async function loginUser({ phone, password }: { phone: string; password: string }) {
  const response = await axios.post(
    `${API_BASE_URL}/auth/login`,
    { phone, password },
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
  return response.data;
}

export async function registerUser({ full_name, phone, password }: { full_name: string; phone: string; password: string }) {
  const response = await axios.post(
    `${API_BASE_URL}/auth/signup`,
    { full_name, phone, password },
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
  return response.data;
}
