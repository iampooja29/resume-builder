import { useState } from "react";
import { useResume } from "../context/ResumeContext";
import { useNavigate } from "react-router-dom";
import AddResumeModal from "../widgets/ResumeFormSteps/AddResumeModal";
import DeleteConfirmModal from "../widgets/ResumeFormSteps/DeleteConfirmModal";
import { FaPlus, FaEllipsisV, FaEye, FaEdit, FaTrash } from "react-icons/fa";

const Dashboard = () => {
  const { resumes, addResume, deleteResume } = useResume();
  const navigate = useNavigate();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);

  const handleCreate = (title: string) => {
    const newResume = addResume(title);
    navigate(`/editor/${newResume.id}/personal-info`);
    setIsModalOpen(false);
  };

  const handleDeleteConfirm = () => {
    if (deleteId) {
      deleteResume(deleteId);
      setDeleteId(null);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Resume Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        <div
          onClick={() => setIsModalOpen(true)}
          className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 cursor-pointer hover:bg-gray-50 transition">
          <FaPlus className="text-3xl text-blue-500 mb-2" />
          <p className="text-gray-600 font-medium">Add New Resume</p>
        </div>

        {resumes.map((resume) => (
          <div
            key={resume.id}
            className="border rounded-lg shadow-sm hover:shadow-md transition bg-white p-4 flex flex-col justify-between relative">
            <div
              className="h-40 bg-gradient-to-r from-blue-100 to-pink-100 rounded-md mb-4 cursor-pointer"
              onClick={() => navigate(`/editor/${resume.id}/personal-info`)}>
            </div>

            <div className="flex justify-between items-center">
              <h2 className="font-semibold text-lg">{resume.title}</h2>
              <div className="relative">
                <button
                  onClick={() =>
                    setMenuOpenId(menuOpenId === resume.id ? null : resume.id)
                  }
                  className="p-2 rounded-full hover:bg-gray-100">
                  <FaEllipsisV />
                </button>

                {menuOpenId === resume.id && (
                  <div className="absolute right-0 mt-2 w-36 bg-white border rounded shadow-md z-10">
                    
                    <button
                      onClick={() => navigate(`/preview/${resume.id}`)}
                      className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm hover:bg-gray-100">
                      <FaEye className="text-gray-600" /> View
                    </button>
                    <button
                      onClick={() => navigate(`/editor/${resume.id}/personal-info`)}
                      className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm hover:bg-gray-100">
                      <FaEdit className="text-blue-600" /> Edit
                    </button>
                    <button
                      onClick={() => setDeleteId(resume.id)}
                      className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100">
                      <FaTrash /> Delete
                    </button>

                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <AddResumeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleCreate}
      />
      <DeleteConfirmModal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
};

export default Dashboard;
