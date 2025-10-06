import React, { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import { useNavigate, useParams } from "react-router-dom";
import { useResume } from "../../context/ResumeContext";
import type { Education, Resume } from "../../types/resume";

const EducationForm: React.FunctionComponent = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getResumeById, updateEducations } = useResume();

  const resume: Resume | undefined = getResumeById(id || "");
  const [educations, setEducations] = useState<Education[]>([]);

  useEffect(() => {
    if (resume?.educations) {
      setEducations(resume.educations);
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

  const handleAddEducation = () => {
    const updated = [
      ...educations,
      {
        id: uuidv4(),
        university: "",
        degree: "",
        percentage: "",
        startDate: "",
        endDate: "",
      },
    ];
    setEducations(updated);
    updateEducations(resume.id, updated);
  };

  const handleRemoveEducation = (eduId: string) => {
    const updated = educations.filter((edu) => edu.id !== eduId);
    setEducations(updated);
    updateEducations(resume.id, updated);
  };

  const handleChange = (
    eduId: string,
    field: keyof Education,
    value: string
  ) => {
    const updated = educations.map((edu) =>
      edu.id === eduId ? { ...edu, [field]: value } : edu
    );
    setEducations(updated);
    updateEducations(resume.id, updated);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">Step 4: Education</h2>
      <p className="text-gray-600 mb-6">Add your education details below.</p>

      <div className="space-y-6">
        {educations.map((edu, index) => (
          <div
            key={edu.id}
            className="border p-4 rounded-lg shadow-sm bg-gray-50 relative">
            <h3 className="font-semibold mb-2">Education {index + 1}</h3>

            <input
              type="text"
              placeholder="University Name"
              value={edu.university}
              onChange={(e) =>
                handleChange(edu.id, "university", e.target.value)
              }
              className="w-full mb-3 p-2 border rounded"
            />

            <input
              type="text"
              placeholder="Degree"
              value={edu.degree}
              onChange={(e) => handleChange(edu.id, "degree", e.target.value)}
              className="w-full mb-3 p-2 border rounded"
            />

            <input
              type="text"
              placeholder="Percentage/CGPA/SGPA"
              value={edu.percentage}
              onChange={(e) =>
                handleChange(edu.id, "percentage", e.target.value)
              }
              className="w-full mb-3 p-2 border rounded"
            />

            <div className="grid grid-cols-2 gap-4 mb-3">
              <div>
                <label className="block text-sm font-medium text-gray-600">
                  Start Date
                </label>
                <input
                  type="date"
                  value={edu.startDate}
                  onChange={(e) =>
                    handleChange(edu.id, "startDate", e.target.value)
                  }
                  className="w-full p-2 border rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600">
                  End Date
                </label>
                <input
                  type="date"
                  value={edu.endDate}
                  onChange={(e) =>
                    handleChange(edu.id, "endDate", e.target.value)
                  }
                  className="w-full p-2 border rounded"
                />
              </div>
            </div>

            <button
              onClick={() => handleRemoveEducation(edu.id)}
              className="absolute top-2 right-2 px-2 py-1 bg-red-500 text-white text-sm rounded">
              Remove
            </button>
          </div>
        ))}

        <button
          onClick={handleAddEducation}
          className="px-4 py-2 border rounded-lg bg-gray-100 hover:bg-gray-200">
          + Add More Education
        </button>
      </div>

      <div className="flex justify-between mt-8">
        <button
          onClick={() => navigate("../experience")}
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
            onClick={() => navigate("../skills")}
            className="px-4 py-2 bg-blue-500 text-white rounded">
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default EducationForm;
