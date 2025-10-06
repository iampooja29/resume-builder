import { useParams } from "react-router-dom";
import { useResume } from "../../context/ResumeContext";

interface ProjectsProps {
  themeColor: string;
}

const Projects: React.FunctionComponent<ProjectsProps> = ({ themeColor }) => {
  const { id } = useParams<{ id: string }>();
  const { getResumeById } = useResume();

  const resume = getResumeById(id || "");

  if (!resume || !resume.projects || resume.projects.length === 0) {
    return null;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-3" style={{ color: themeColor }}>
        Projects
      </h2>

      <div className="space-y-4 text-gray-700">
        {resume.projects.map((proj) => (
          <div key={proj.id} className="mb-2">
            {proj.title && (
              <div className="font-semibold text-lg">{proj.title}</div>
            )}
            {proj.description && <div>{proj.description}</div>}
            {proj.link && (
              <div>
                <a
                  href={proj.link}
                  target="_blank"
                  className="text-blue-600 underline"
                >
                  {proj.link}
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
