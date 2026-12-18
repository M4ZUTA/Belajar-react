import AxiosInstance from "@/Utils/AxiosInstance";

export const login = async (email, password) => {
  const res = await AxiosInstance.get("/user", {
    params: {
      email,
      password,
    },
  });

  if (res.data.length === 0) {
    throw new Error("Email atau password salah!");
  }

  return res.data[0];
};