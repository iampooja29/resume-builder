import { Outlet, useParams } from "react-router-dom";
import { useResume } from "../context/ResumeContext";
import ResumePreview from "../widgets/ResumePreview";
import Navbar from "../layout/Navbar";

const Editor = () => {
  const { id } = useParams();
  const { getResumeById } = useResume();

  const resume = getResumeById(id || "");

  if (!resume) {
    return (
      <div className="p-6">
        <p>Resume not found.</p>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col">
      <Navbar />

      <div className="flex-1 p-6 grid grid-cols-2 gap-6 bg-gray-100">

        <div className="bg-white rounded-lg shadow-md p-6 overflow-y-auto">
          <Outlet />
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 overflow-y-auto">
          <ResumePreview />
        </div>
      </div>
    </div>
  );
};

export default Editor;
