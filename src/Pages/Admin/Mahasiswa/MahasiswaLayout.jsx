// import { useState, useEffect } from "react";
// import { Outlet } from "react-router-dom";

// import { mahasiswaList } from "@/Data/Dummy";

// const MahasiswaLayout = () => {
//   const [mahasiswa, setMahasiswa] = useState([]);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setMahasiswa(mahasiswaList);
//     }, 500);

//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <Outlet
//       context={{
//         mahasiswa,
//         setMahasiswa,
//       }}
//     />
//   );
// };

// export default MahasiswaLayout;

import { Outlet, useOutletContext } from "react-router-dom";

const MahasiswaLayout = () => {
  const { mahasiswa, setMahasiswa } = useOutletContext();

  return (
    <Outlet
      context={{
        mahasiswa,
        setMahasiswa,
      }}
    />
  );
};

export default MahasiswaLayout;