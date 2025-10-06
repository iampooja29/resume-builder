import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useResume } from "../../context/ResumeContext";

const SummaryForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getResumeById, updateSummary } = useResume();

  const resume = getResumeById(id || "");

  const [summary, setSummary] = useState<string>("");

  // Load existing summary
  useEffect(() => {
    if (resume && resume.summary) {
      setSummary(resume.summary.content || "");
    }
  }, [resume]);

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

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setSummary(value);
    if (id) {
      updateSummary(id, { content: value });
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">Step 2: Summary</h2>
      <p className="text-gray-600 mb-6">
        Add your small summary/profile below.
      </p>

      <textarea
        className="w-full p-3 border rounded h-32"
        placeholder="Add your professional summary"
        value={summary}
        onChange={handleChange}
      />

      <div className="flex justify-between mt-6">

        <button
          onClick={() => navigate(`../personal-info`)}
          className="px-4 py-2 bg-gray-500 text-white rounded">
          Back
        </button>

        <div className="flex gap-4">
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 bg-gray-500 text-white rounded">
            Save & Exit
          </button>

          <button
            onClick={() => navigate(`../experience`)}
            className="px-4 py-2 bg-blue-500 text-white rounded">
            Next
          </button>
          
        </div>
      </div>
    </div>
  );
};

export default SummaryForm;
