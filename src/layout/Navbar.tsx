import { FaArrowLeft, FaFileAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="bg-gray-900 text-white px-6 py-3 flex items-center justify-between shadow-md">
      <div className="flex items-center gap-2 text-lg font-bold">
        <FaFileAlt className="text-blue-400" />
        Resume Builder
      </div>

      <button
        onClick={() => navigate("/")}
        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium">
        <FaArrowLeft /> Back to Dashboard
      </button>
    </nav>
  );
};

export default Navbar;
