import { useEffect, useState } from "react";
import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import { dosenList } from "@/Data/Dummy";
import { useChart } from "@/Utils/Hooks/useChart";

import StudentChart from "@/Pages/Admin/Charts/StudentChart";
import GenderChart from "@/Pages/Admin/Charts/GenderChart";
import RegistrationChart from "@/Pages/Admin/Charts/RegistrationChart";
import GradeChart from "@/Pages/Admin/Charts/GradeChart";
import LecturerChart from "@/Pages/Admin/Charts/LecturerChart";

const Dashboard = () => {
  const [dosen, setDosen] = useState([]);

  const { data: chartData, isLoading, isError } = useChart();

  useEffect(() => {
    const storedDosen = localStorage.getItem("dosen");
    setDosen(storedDosen ? JSON.parse(storedDosen) : dosenList);
  }, []);

  const totalDosen = dosen.length;
  const dosenAktif = dosen.filter((item) => item.status === "Aktif").length;
  const dosenCuti = dosen.filter((item) => item.status === "Cuti").length;

  const cards = [
    { title: "Total Dosen", value: totalDosen },
    { title: "Dosen Aktif", value: dosenAktif },
    { title: "Dosen Cuti", value: dosenCuti },
  ];

  return (
    <div>
      <Heading className="mb-6">Dashboard</Heading>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {cards.map((item) => (
          <Card key={item.title} className="p-6">
            <p className="text-gray-600">{item.title}</p>
            <p className="text-3xl font-bold text-orange-600 mt-2">
              {item.value}
            </p>
          </Card>
        ))}
      </div>

      {isLoading && (
        <p className="mt-6 text-gray-600">Memuat data grafik...</p>
      )}

      {isError && (
        <p className="mt-6 text-red-600">
          Gagal mengambil data grafik.
        </p>
      )}

      {!isLoading && !isError && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mt-6">
          <Card>
            <h3 className="font-semibold text-gray-700 mb-4">
              Jumlah Mahasiswa per Fakultas
            </h3>
            <StudentChart data={chartData.students} />
          </Card>

          <Card>
            <h3 className="font-semibold text-gray-700 mb-4">
              Rasio Gender Mahasiswa
            </h3>
            <GenderChart data={chartData.genderRatio} />
          </Card>

          <Card>
            <h3 className="font-semibold text-gray-700 mb-4">
              Tren Pendaftaran Mahasiswa
            </h3>
            <RegistrationChart data={chartData.registrations} />
          </Card>

          <Card>
            <h3 className="font-semibold text-gray-700 mb-4">
              Distribusi Nilai Mahasiswa
            </h3>
            <GradeChart data={chartData.gradeDistribution} />
          </Card>

          <Card>
            <h3 className="font-semibold text-gray-700 mb-4">
              Distribusi Jabatan Akademik Dosen
            </h3>
            <LecturerChart data={chartData.lecturerRanks} />
          </Card>
        </div>
      )}
    </div>
  );
};

export default Dashboard;