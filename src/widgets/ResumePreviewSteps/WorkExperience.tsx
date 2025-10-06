import { useParams } from "react-router-dom";
import { useResume } from "../../context/ResumeContext";

interface WorkExperienceProps {
  themeColor: string;
}

const WorkExperience: React.FunctionComponent<WorkExperienceProps> = ({ themeColor }) => {

  const { id } = useParams<{ id: string }>();
  const { getResumeById } = useResume();
  
  const resume = getResumeById(id || "");

  if (!resume){
    return null;
  } 

  return (
    <div className="mb-6">
      <h2 className="text-2xl font-bold mb-3" style={{ color: themeColor }} >
        Work Experience
      </h2>

      {resume.experiences && resume.experiences.length > 0 ? (
        resume.experiences.map((exp) => (
          <div key={exp.id} className="mb-4">
            <h3 className="font-semibold text-lg">{exp.position}</h3>
            <p className="text-gray-500 text-sm">
              {exp.company}
              {exp.city || exp.state ? (
                <> – {exp.city}{exp.state ? `, ${exp.state}` : ""}</>
              ) : null}
            </p>
            {(exp.startDate || exp.endDate) && (
              <p className="text-gray-500 text-sm">
                {exp.startDate ? new Date(exp.startDate).getFullYear(): ""}
                {exp.startDate && exp.endDate ? " - " : ""}
                {exp.endDate ? new Date(exp.endDate).getFullYear() : ""}
              </p>
            )}
            {exp.summary && (
              <p className="text-gray-700 text-sm whitespace-pre-line">
                {exp.summary}
              </p>
            )}
          </div>
        ))
      ) : (
        <p className="text-white-600 text-sm">
          No work experience added yet.
        </p>
      )}
    </div>
  );
};

export default WorkExperience;
