import React from "react";
import { Line } from "rc-progress";
import { FaStar, FaRegStar } from "react-icons/fa";
import { useResume } from "../../context/ResumeContext";
import { useParams } from "react-router-dom";

const SkillsPreview: React.FunctionComponent = () => {
  const { id } = useParams<{ id: string }>();
  const { getResumeById } = useResume();

  const resume = getResumeById(id || "");

  return (
    <div>
      <h3 className="text-lg font-semibold uppercase tracking-wide mb-2 border-b border-gray-500 pb-1">
        Skills
      </h3>

      {(!resume || !resume.skills || resume.skills.length === 0) && (
        <p className="text-sm text-white-600">No skills added yet.</p>
      )}

      {resume && resume.skills && resume.skills.length > 0 && (
        <div className="space-y-3">
          {resume.skills.map((skill) => (
            <div key={skill.id} className="flex flex-col">

              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">{skill.name}</span>
                  <div className="flex space-x-0.5">
                    {[1, 2, 3, 4, 5].map((star) =>
                      star <= skill.rating ? (
                        <FaStar key={star} className="text-yellow-500 text-sm mb-2" />
                      ) : (
                        <FaRegStar key={star} className="text-gray-300 text-sm mb-2" />
                      )
                    )}
                </div>
              </div>

              <Line
                percent={(skill.rating / 5) * 100}
                strokeWidth={4}
                strokeColor="#facc15"
                trailWidth={4}
                trailColor="#e5e7eb"
              />
              
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SkillsPreview;
