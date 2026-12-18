import Input from "@/Pages/Admin/Components/Input";
import Label from "@/Pages/Admin/Components/Label";
import Button from "@/Pages/Admin/Components/Button";
import Heading from "@/Pages/Admin/Components/Heading";

const MahasiswaModal = ({
  isOpen,
  isEdit,
  form,
  onChange,
  onClose,
  onSubmit,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <Heading as="h2" className="mb-4">
          {isEdit ? "Edit Mahasiswa" : "Tambah Mahasiswa"}
        </Heading>

        <form onSubmit={onSubmit}>
          <div className="mb-4">
            <Label htmlFor="nim">NIM</Label>

            <Input
              type="text"
              name="nim"
              value={form.nim}
              onChange={onChange}
              readOnly={isEdit}
              required
              placeholder="Masukkan NIM"
            />
          </div>

          <div className="mb-4">
            <Label htmlFor="nama">Nama</Label>

            <Input
              type="text"
              name="nama"
              value={form.nama}
              onChange={onChange}
              required
              placeholder="Masukkan nama mahasiswa"
            />
          </div>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
            >
              Batal
            </Button>

            <Button type="submit">
              {isEdit ? "Update" : "Simpan"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MahasiswaModal;