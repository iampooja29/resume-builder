import React, { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import { useNavigate, useParams } from "react-router-dom";
import { useResume } from "../../context/ResumeContext";
import type { Project, Resume } from "../../types/resume";

const ProjectsForm: React.FunctionComponent = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getResumeById, updateProjects } = useResume();

  const resume: Resume | undefined = getResumeById(id || "");
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    if (resume?.projects) {
      setProjects(resume.projects);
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

  const handleAddProject = () => {
    const updated = [
      ...projects,
      { 
        id: uuidv4(), 
        title: "", 
        description: "", 
        link: "" 
      },
    ];
    setProjects(updated);
    updateProjects(resume.id, updated);
  };

  const handleRemoveProject = (projectId: string) => {
    const updated = projects.filter((proj) => proj.id !== projectId);
    setProjects(updated);
    updateProjects(resume.id, updated);
  };

  const handleChange = (
    projectId: string,
    field: keyof Project,
    value: string
  ) => {
    const updated = projects.map((proj) => proj.id === projectId ? { ...proj, [field]: value } : proj );
    setProjects(updated);
    updateProjects(resume.id, updated);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">Step 8: Projects (Optional)</h2>
      <p className="text-gray-600 mb-6">
        Add your projects below. You can skip this step if you want.
      </p>

      <div className="space-y-6">
        {projects.map((proj, index) => (
          <div
            key={proj.id}
            className="border p-4 rounded-lg shadow-sm bg-gray-50 relative">
            <h3 className="font-semibold mb-2">Project {index + 1}</h3>

            <input
              type="text"
              placeholder="Project Title"
              value={proj.title}
              onChange={(e) => handleChange(proj.id, "title", e.target.value)}
              className="w-full mb-3 p-2 border rounded"
            />

            <textarea
              placeholder="Project Description"
              value={proj.description}
              onChange={(e) => handleChange(proj.id, "description", e.target.value)}
              className="w-full p-2 border rounded mb-3"
              rows={3}
            />

            <input
              type="text"
              placeholder="Project Link (optional)"
              value={proj.link || ""}
              onChange={(e) => handleChange(proj.id, "link", e.target.value)}
              className="w-full mb-3 p-2 border rounded"
            />

            <button
              onClick={() => handleRemoveProject(proj.id)}
              className="absolute top-2 right-2 px-2 py-1 bg-red-500 text-white text-sm rounded">
              Remove
            </button>
          </div>
        ))}

        <button
          onClick={handleAddProject}
          className="px-4 py-2 border rounded-lg bg-gray-100 hover:bg-gray-200">
          + Add Project
        </button>
      </div>

      <div className="flex justify-between mt-8">
        <button
          onClick={() => navigate("../certificates")}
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
            onClick={() => navigate(`/preview/${id}`)}
            className="px-4 py-2 bg-blue-500 text-white rounded">
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectsForm;