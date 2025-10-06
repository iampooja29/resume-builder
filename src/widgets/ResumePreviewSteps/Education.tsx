import React from "react";
import { useParams } from "react-router-dom";
import { useResume } from "../../context/ResumeContext";

const Education: React.FunctionComponent = () => {
  const { id } = useParams<{ id: string }>();
  const { getResumeById } = useResume();

  const resume = getResumeById(id || "");

  if (!resume) {
    return null;
  }

  const formatDates = (startDate: string, endDate: string) => {
    const start = startDate ? startDate.slice(0, 4) : "";
    const end = endDate ? endDate.slice(0, 4) : "";

    if (start && end){
      return `(${start} - ${end})`;
    } 
    if (start){
      return `(${start})`;
    }
    if (end){
      return `(${end})`;
    }
    return "";
  };

  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold uppercase tracking-wide mb-2 border-b border-gray-500 pb-1">
        Education
      </h3>

      <div className="space-y-4">
        {resume.educations && resume.educations.length > 0 ? (
          resume.educations.map((edu) => (
            <div key={edu.id}>
              <p className="font-semibold text-lg">{edu.university}</p>
              <p className="text-white-600 text-sm">
                {edu.degree}
                <br />
                {formatDates(edu.startDate, edu.endDate)}
              </p>
              <p className="text-white-600 text-sm font-bold">
                Percentage/CGPA: {edu.percentage}
              </p>
            </div>
          ))
        ) : (
          <p className="text-white-600 text-sm">No education added yet.</p>
        )}
      </div>
    </div>
  );
};

export default Education;
