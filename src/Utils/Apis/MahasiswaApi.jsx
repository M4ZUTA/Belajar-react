import AxiosInstance from "@/Utils/AxiosInstance";

// Ambil semua mahasiswa dengan pagination, search, dan sorting
export const getAllMahasiswa = (params = {}) =>
  AxiosInstance.get("/mahasiswa", { params });

// Ambil satu mahasiswa
export const getMahasiswa = (id) =>
  AxiosInstance.get(`/mahasiswa/${id}`);

// Tambah mahasiswa
export const storeMahasiswa = (data) =>
  AxiosInstance.post("/mahasiswa", data);

// Update mahasiswa
export const updateMahasiswa = (id, data) =>
  AxiosInstance.put(`/mahasiswa/${id}`, data);

// Hapus mahasiswa
export const deleteMahasiswa = (id) =>
  AxiosInstance.delete(`/mahasiswa/${id}`);