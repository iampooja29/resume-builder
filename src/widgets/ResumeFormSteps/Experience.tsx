import React, { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import { useNavigate, useParams } from "react-router-dom";
import { useResume } from "../../context/ResumeContext";
import type { Experience, Resume } from "../../types/resume";

const ExperienceForm: React.FunctionComponent = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getResumeById, updateExperiences } = useResume();

  const resume: Resume | undefined = getResumeById(id || "");
  const [experiences, setExperiences] = useState<Experience[]>([]);

  useEffect(() => {
    if (resume?.experiences) {
      setExperiences(resume.experiences);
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

  const handleAddExperience = () => {
    const updated = [
      ...experiences,
      {
        id: uuidv4(),
        position: "",
        company: "",
        city: "",
        state: "",
        startDate: "",
        endDate: "",
        summary: "",
      },
    ];
    setExperiences(updated);
    updateExperiences(resume.id, updated);
  };

  const handleRemoveExperience = (expId: string) => {
    const updated = experiences.filter((exp) => exp.id !== expId);
    setExperiences(updated);
    updateExperiences(resume.id, updated);
  };

  const handleChange = (
    expId: string,
    field: keyof Experience,
    value: string
  ) => {
    const updated = experiences.map((exp) => exp.id === expId ? { ...exp, [field]: value } : exp );
    setExperiences(updated);
    updateExperiences(resume.id, updated);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">
        Step 3: Professional Experience
      </h2>
      <p className="text-gray-600 mb-6">
        Add your previous job experiences below.
      </p>

      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <div
            key={exp.id}
            className="border p-4 rounded-lg shadow-sm bg-gray-50 relative">
            <h3 className="font-semibold mb-2">
              Experience {index + 1}
            </h3>

            <input
              type="text"
              placeholder="Position Title"
              value={exp.position}
              onChange={(e) => handleChange(exp.id, "position", e.target.value)}
              className="w-full mb-3 p-2 border rounded"
            />

            <input
              type="text"
              placeholder="Company Name"
              value={exp.company}
              onChange={(e) => handleChange(exp.id, "company", e.target.value) }
              className="w-full mb-3 p-2 border rounded"
            />

            <div className="grid grid-cols-2 gap-4 mb-3">
              <input
                type="text"
                placeholder="City"
                value={exp.city}
                onChange={(e) => handleChange(exp.id, "city", e.target.value) }
                className="w-full p-2 border rounded"
              />
              <input
                type="text"
                placeholder="State"
                value={exp.state}
                onChange={(e) => handleChange(exp.id, "state", e.target.value) }
                className="w-full p-2 border rounded"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-3">
              <div>
                <label className="block text-sm font-medium text-gray-600">
                  Start Date
                </label>
                <input
                  type="date"
                  value={exp.startDate}
                  onChange={(e) => handleChange(exp.id, "startDate", e.target.value) }
                  className="w-full p-2 border rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600">
                  End Date
                </label>
                <input
                  type="date"
                  value={exp.endDate}
                  onChange={(e) => handleChange(exp.id, "endDate", e.target.value) }
                  className="w-full p-2 border rounded"
                />
              </div>
            </div>

            <textarea
              placeholder="Summary of your role and responsibilities"
              value={exp.summary}
              onChange={(e) => handleChange(exp.id, "summary", e.target.value) }
              className="w-full p-2 border rounded mb-3"
              rows={3}
            />

            <button
              onClick={() => handleRemoveExperience(exp.id)}
              className="absolute top-2 right-2 px-2 py-1 bg-red-500 text-white text-sm rounded">
              Remove
            </button>
          </div>
        ))}

        <button
          onClick={handleAddExperience}
          className="px-4 py-2 border rounded-lg bg-gray-100 hover:bg-gray-200">
          + Add More Experience
        </button>
      </div>

      <div className="flex justify-between mt-8">
        <button
          onClick={() => navigate("../personal-info")}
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
            onClick={() => navigate("../education")}
            className="px-4 py-2 bg-blue-500 text-white rounded">
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExperienceForm;
