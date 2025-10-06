import React, { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import { Line } from "rc-progress";
import { useParams, useNavigate } from "react-router-dom";
import { useResume } from "../../context/ResumeContext";
import type { Skill, Resume } from "../../types/resume";
import { FaStar, FaRegStar } from "react-icons/fa";

const SkillsForm: React.FunctionComponent = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getResumeById, updateSkills } = useResume();

  const resume: Resume | undefined = getResumeById(id || "");
  
  const [skills, setSkills] = useState<Skill[]>([]);

  useEffect(() => {
    if (resume?.skills) {
      setSkills(resume.skills);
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

  const handleAddSkill = () => {
    const updated = [...skills, 
      { 
        id: uuidv4(), 
        name: "", 
        rating: 0 
      }];
    setSkills(updated);
    updateSkills(resume.id, updated);
  };

  const handleRemoveSkill = (skillId: string) => {
    const updated = skills.filter((s) => s.id !== skillId);
    setSkills(updated);
    updateSkills(resume.id, updated);
  };

  const handleNameChange = (skillId: string, value: string) => {
    const updated = skills.map((s) => s.id === skillId ? { ...s, name: value } : s );
    setSkills(updated);
    updateSkills(resume.id, updated);
  };

  const handleRatingChange = (skillId: string, rating: number) => {
    const updated = skills.map((s) => s.id === skillId ? { ...s, rating } : s );
    setSkills(updated);
    updateSkills(resume.id, updated);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">Step 5: Skills</h2>
      <p className="text-gray-600 mb-6">
        Add your Technical-Skills below.
      </p>

      <div className="space-y-4">
        {skills.map((skill) => (
          <div
            key={skill.id}
            className="p-4 border rounded-xl shadow-sm bg-gray-50">
            <input
              type="text"
              value={skill.name}
              placeholder="Skill name"
              onChange={(e) => handleNameChange(skill.id, e.target.value)}
              className="w-full px-3 py-2 border rounded-lg mb-2"
            />

            {/* Star Rating*/}
            <div className="flex items-center space-x-1 mb-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => handleRatingChange(skill.id, star)}
                  className="text-2xl focus:outline-none">
                  {star <= skill.rating ? (
                    <FaStar className="text-yellow-500" />
                  ) : (
                    <FaRegStar className="text-gray-300" />
                  )}
                </button>
              ))}
            </div>

            {/* Progress Bar */}
            <Line
              percent={(skill.rating / 5) * 100}
              strokeWidth={4}
              strokeColor="#facc15"
              trailWidth={4}
              trailColor="#e5e7eb"
            />

            <div className="flex justify-end mt-2">
              <button
                onClick={() => handleRemoveSkill(skill.id)}
                className="px-3 py-1 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600">
                Remove
              </button>
            </div>
          </div>
        ))}

        <button
          onClick={handleAddSkill}
          className="px-4 py-2 border rounded-lg bg-gray-100 hover:bg-gray-200">
          + Add More Skills
        </button>

      </div>

      <div className="flex justify-between mt-8">
  
        <button
          onClick={() => navigate(`../education`)}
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
            onClick={() => navigate(`../languages`)}
            className="px-4 py-2 bg-blue-500 text-white rounded">
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default SkillsForm;
