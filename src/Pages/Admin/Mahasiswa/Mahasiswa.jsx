import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import Button from "@/Pages/Admin/Components/Button";
import MahasiswaTable from "./MahasiswaTable";
import MahasiswaModal from "./MahasiswaModal";

import {
  useMahasiswa,
  useStoreMahasiswa,
  useUpdateMahasiswa,
  useDeleteMahasiswa,
} from "@/Utils/Hooks/useMahasiswa";

import {
  confirmDelete,
  confirmUpdate,
} from "@/Utils/Helpers/SwalHelpers";

import { toastError } from "@/Utils/Helpers/ToastHelpers";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";

const Mahasiswa = () => {
  const navigate = useNavigate();
  const { user } = useAuthStateContext();

  const canCreate = user?.permission?.includes("mahasiswa.create");
  const canUpdate = user?.permission?.includes("mahasiswa.update");
  const canDelete = user?.permission?.includes("mahasiswa.delete");

  // State pagination, search, dan sorting
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [sortBy, setSortBy] = useState("nama");
  const [sortOrder, setSortOrder] = useState("asc");
  const [search, setSearch] = useState("");

  // Parameter query React Query
  const query = {
    q: search,
    _sort: sortBy,
    _order: sortOrder,
    _page: page,
    _limit: limit,
  };

  // Mengambil data mahasiswa
  const {
    data: result = { data: [], total: 0 },
    isLoading: loading,
    isPlaceholderData,
  } = useMahasiswa(query);

  const mahasiswa = result.data;
  const totalCount = result.total;
  const totalPages = Math.ceil(totalCount / limit);

  // Mutation React Query
  const { mutate: store } = useStoreMahasiswa();
  const { mutateAsync: update } = useUpdateMahasiswa();
  const { mutateAsync: remove } = useDeleteMahasiswa();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);

  const [form, setForm] = useState({
    id: null,
    nim: "",
    nama: "",
  });

  const resetForm = () => {
    setForm({ id: null, nim: "", nama: "" });
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleTambah = () => {
    if (!canCreate) return;

    setIsEdit(false);
    resetForm();
    setIsModalOpen(true);
  };

  const handleEdit = (mhs) => {
    if (!canUpdate) return;

    setIsEdit(true);
    setForm({
      id: mhs.id,
      nim: mhs.nim,
      nama: mhs.nama,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isEdit && !canUpdate) return;
    if (!isEdit && !canCreate) return;

    if (isEdit) {
      confirmUpdate(async () => {
        await update({ id: form.id, data: form });
        resetForm();
        setIsModalOpen(false);
      });
    } else {
      const nimExists = mahasiswa.some(
        (mhs) => mhs.nim === form.nim
      );

      if (nimExists) {
        toastError("NIM sudah terdaftar!");
        return;
      }

      store(
        {
          nim: form.nim,
          nama: form.nama,
        },
        {
          onSuccess: () => {
            resetForm();
            setIsModalOpen(false);
          },
        }
      );
    }
  };

  const handleDelete = (id) => {
    if (!canDelete) return;

    confirmDelete(async () => {
      await remove(id);
    });
  };

  // Mengubah pencarian dan kembali ke halaman pertama
  const handleSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  // Mengubah jumlah data per halaman
  const handleLimit = (value) => {
    setLimit(Number(value));
    setPage(1);
  };

  return (
    <Card>
      <div className="flex justify-between items-center mb-4">
        <Heading as="h2" className="mb-0 text-left">
          Daftar Mahasiswa
        </Heading>

        {canCreate && (
          <Button onClick={handleTambah}>
            + Tambah Mahasiswa
          </Button>
        )}
      </div>

      {/* Search, sorting, dan jumlah data */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4">
        <input
          type="text"
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Cari mahasiswa..."
          className="border rounded px-3 py-2"
        />

        <select
          value={sortBy}
          onChange={(e) => {
            setSortBy(e.target.value);
            setPage(1);
          }}
          className="border rounded px-3 py-2"
        >
          <option value="nama">Nama</option>
          <option value="nim">NIM</option>
          <option value="max_sks">Max SKS</option>
        </select>

        <select
          value={sortOrder}
          onChange={(e) => {
            setSortOrder(e.target.value);
            setPage(1);
          }}
          className="border rounded px-3 py-2"
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>

        <select
          value={limit}
          onChange={(e) => handleLimit(e.target.value)}
          className="border rounded px-3 py-2"
        >
          <option value="5">5 data</option>
          <option value="10">10 data</option>
          <option value="25">25 data</option>
        </select>
      </div>

      {loading ? (
        <p className="text-center py-4">Memuat data...</p>
      ) : (
        <>
          <MahasiswaTable
            data={mahasiswa}
            onEdit={canUpdate ? handleEdit : undefined}
            onDelete={canDelete ? handleDelete : undefined}
            onDetail={(id) =>
              navigate(`/admin/mahasiswa/${id}`)
            }
          />

          {/* Informasi pagination */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 mt-4">
            <p className="text-sm text-gray-600">
              Total data: {totalCount} mahasiswa
            </p>

            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="secondary"
                disabled={page === 1 || isPlaceholderData}
                onClick={() => setPage((old) => old - 1)}
              >
                Sebelumnya
              </Button>

              <span className="text-sm">
                Halaman {page} dari {Math.max(totalPages, 1)}
              </span>

              <Button
                size="sm"
                variant="secondary"
                disabled={
                  page >= totalPages ||
                  totalPages === 0 ||
                  isPlaceholderData
                }
                onClick={() => setPage((old) => old + 1)}
              >
                Berikutnya
              </Button>
            </div>
          </div>
        </>
      )}

      {isModalOpen && (isEdit ? canUpdate : canCreate) && (
        <MahasiswaModal
          isOpen={isModalOpen}
          isEdit={isEdit}
          form={form}
          onChange={handleChange}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleSubmit}
        />
      )}
    </Card>
  );
};

export default Mahasiswa;