import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import Button from "@/Pages/Admin/Components/Button";
import { getMahasiswa } from "@/Utils/Apis/MahasiswaApi";

const MahasiswaDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [mahasiswa, setMahasiswa] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMahasiswa = async () => {
      try {
        const res = await getMahasiswa(id);
        setMahasiswa(res.data);
      } catch (error) {
        setMahasiswa(null);
      } finally {
        setLoading(false);
      }
    };

    fetchMahasiswa();
  }, [id]);

  if (loading) {
    return (
      <p className="text-center py-4">
        Memuat data...
      </p>
    );
  }

  if (!mahasiswa) {
    return (
      <Card>
        <p className="text-red-600 mb-4">
          Data mahasiswa tidak ditemukan.
        </p>

        <Button onClick={() => navigate("/admin/mahasiswa")}>
          Kembali
        </Button>
      </Card>
    );
  }

  return (
    <Card>
      <Heading as="h2" className="mb-4 text-left">
        Detail Mahasiswa
      </Heading>

      <table className="table-auto text-sm w-full">
        <tbody>
          <tr>
            <td className="py-2 px-4 font-medium">NIM</td>
            <td className="py-2 px-4">{mahasiswa.nim}</td>
          </tr>

          <tr>
            <td className="py-2 px-4 font-medium">Nama</td>
            <td className="py-2 px-4">{mahasiswa.nama}</td>
          </tr>
        </tbody>
      </table>

      <div className="mt-4">
        <Button onClick={() => navigate("/admin/mahasiswa")}>
          Kembali
        </Button>
      </div>
    </Card>
  );
};

export default MahasiswaDetail;