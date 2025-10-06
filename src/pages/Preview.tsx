import { useParams, useNavigate } from "react-router-dom";
import { useResume } from "../context/ResumeContext";
import ResumePreview from "../widgets/ResumePreview";
import Navbar from "../layout/Navbar";

const Preview = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getResumeById } = useResume();

  const resume = getResumeById(id || "");

  if (!resume) {
    return (
      <div className="p-6">
        <p>Resume not found.</p>
        <button
          onClick={() => navigate("/")}
          className="mt-2 px-4 py-2 bg-blue-500 text-white rounded">
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <main className="flex-1 flex justify-center items-start p-6">
        <div className="w-full max-w-6xl">
          <ResumePreview />
        </div>
      </main>
    </div>
  );
};

export default Preview;
