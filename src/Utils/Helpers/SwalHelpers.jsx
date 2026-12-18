import Swal from "sweetalert2";

const confirmAction = async (title, confirmText, successTitle, onConfirm) => {
  const result = await Swal.fire({
    title,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: "Batal",
  });

  if (result.isConfirmed) {
    try {
      await onConfirm();

      await Swal.fire(successTitle, "", "success");
    } catch (error) {
      await Swal.fire(
        "Gagal!",
        "Operasi tidak berhasil dilakukan.",
        "error"
      );
    }
  }
};

export const confirmLogout = (onConfirm) => {
  return confirmAction(
    "Yakin ingin logout?",
    "Ya, logout",
    "Logout berhasil",
    onConfirm
  );
};

export const confirmDelete = (onConfirm) => {
  return confirmAction(
    "Yakin ingin menghapus data ini?",
    "Ya, hapus",
    "Data berhasil dihapus",
    onConfirm
  );
};

export const confirmUpdate = (onConfirm) => {
  return confirmAction(
    "Yakin ingin memperbarui data ini?",
    "Ya, perbarui",
    "Data berhasil diperbarui",
    onConfirm
  );
};