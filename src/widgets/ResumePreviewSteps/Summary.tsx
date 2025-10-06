import React from "react";
import { useResume } from "../../context/ResumeContext";
import { useParams } from "react-router-dom";

interface SummaryProps {
  themeColor: string;
}

const Summary: React.FunctionComponent<SummaryProps> = ({ themeColor }) => {
  const { id } = useParams();
  const { getResumeById } = useResume();

  const resume = getResumeById(id || "");

  if (!resume){
    return null;
  }

  return (
    <div className="mb-6">
      <h2 className="text-2xl font-bold mb-3" style={{ color: themeColor }}>
        Profile
      </h2>

      {resume.summary && resume.summary.content?.trim() ? (
        <p className="text-gray-700 leading-relaxed text-sm">
          {resume.summary.content}
        </p>
      ) : (
        <p className="text-white-600 text-sm">No summary added yet.</p>
      )}

    </div>
  );
};

export default Summary;
