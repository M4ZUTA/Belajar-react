import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";

const Header = () => {
  const { user } = useAuthStateContext();

  return (
    <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-semibold text-gray-800">
        ADMIN-13361
      </h1>

      <p className="text-sm font-medium text-gray-600">
        Role: {user?.role}
      </p>
    </header>
  );
};

export default Header;