import React from "react";
import { useResume } from "../../context/ResumeContext";
import { useParams } from "react-router-dom";

const Languages: React.FunctionComponent = () => {
  const { id } = useParams();
  const { getResumeById } = useResume();

  const resume = getResumeById(id || "");

  if (!resume){
    return null;
  }

  const { english, hindi, gujarati, others } = resume.languages || {};

  const selectedLanguages: string[] = [];
  // console.log("lanugagess---",selectedLanguages);

  if (english){
    selectedLanguages.push("English");
  }
  if (hindi){
    selectedLanguages.push("Hindi");
  }
  if (gujarati){
    selectedLanguages.push("Gujarati");
  } 
  if (others && others.length > 0){
    selectedLanguages.push(...others);
  } 

  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold uppercase tracking-wide mb-2 border-b border-gray-500 pb-1">
        Languages
      </h3>

      {selectedLanguages.length > 0 ? (
        <ul className="list-disc list-inside text-white-600 text-sm">
          {selectedLanguages.map((lang, index) => (
            <li key={index}>{lang}</li>
          ))}
        </ul>
      ) : (
        <p className="text-white-600 text-sm">No languages added yet.</p>
      )}
    </div>
  );
};

export default Languages;
