import { NavLink, useNavigate } from "react-router-dom";
import Button from "@/Pages/Admin/Components/Button";
import { confirmLogout } from "@/Utils/Helpers/SwalHelpers";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";

const Sidebar = () => {
  const navigate = useNavigate();
  const { user, setUser } = useAuthStateContext();

  const handleLogout = () => {
    confirmLogout(() => {
      setUser(null);
      navigate("/");
    });
  };

  const linkClass = ({ isActive }) =>
    `px-4 py-2 rounded transition ${
      isActive
        ? "bg-blue-700 text-white"
        : "text-white hover:bg-blue-700"
    }`;

  return (
    <nav className="bg-blue-800 px-4 py-3 flex flex-wrap items-center gap-3">
      {user?.permission?.includes("dashboard.page") && (
        <NavLink to="/admin/dashboard" className={linkClass}>
          Dashboard
        </NavLink>
      )}

      {user?.permission?.includes("dosen.page") && (
        <NavLink to="/admin/dosen" className={linkClass}>
          Dosen
        </NavLink>
      )}

      {user?.permission?.includes("mahasiswa.page") && (
        <NavLink to="/admin/mahasiswa" className={linkClass}>
          Mahasiswa
        </NavLink>
      )}

      <div className="ml-auto">
        <Button
          variant="secondary"
          size="sm"
          onClick={handleLogout}
        >
          Logout
        </Button>
      </div>
    </nav>
  );
};

export default Sidebar;