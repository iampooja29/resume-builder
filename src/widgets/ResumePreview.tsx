import { useParams, useNavigate } from "react-router-dom";
import { useResume } from "../context/ResumeContext";
import ResumeAction from "../layout/ResumeActions";
import ThemeSelector from "../widgets/Theme/ThemeSelector";

import Contact from "../widgets/ResumePreviewSteps/Contact";
import Education from "../widgets/ResumePreviewSteps/Education";
import Skills from "../widgets/ResumePreviewSteps/Skills";
import Languages from "../widgets/ResumePreviewSteps/Languages";
import Summary from "../widgets/ResumePreviewSteps/Summary";
import WorkExperience from "../widgets/ResumePreviewSteps/WorkExperience";
import Projects from "../widgets/ResumePreviewSteps/Projects";
import Certificates from "../widgets/ResumePreviewSteps/Certificates";

import { useGeneratePDF } from "../utils/pdfGenerator";

const ResumePreview = () => {
  const { id } = useParams();
  const { getResumeById } = useResume();
  const navigate = useNavigate();

  const { toPDF, targetRef } = useGeneratePDF("Resume.pdf");

  const resume = getResumeById(id || "");

  if (!resume){
    return <p>No preview available</p>;
  }

  const info = resume.personalInfo;
  const themeColor = resume.themeColor || "#2563eb";

  const handlePreview = () => navigate(`/preview/${id}`);
  const handleDownload = () => toPDF();

  return (
    <div>
      <div className="flex items-center justify-between">
        <ThemeSelector />
        <ResumeAction onPreview={handlePreview} onDownload={handleDownload} />
      </div>

      <div
        ref={targetRef}
        className="max-w-5xl mx-auto my-8 shadow-xl rounded-xl overflow-hidden border border-gray-200 font-sans">
        <div className="flex flex-col md:flex-row">
          {/* Left Sidebar */}
          <div
            className="md:w-1/3 text-gray-100 p-8 flex flex-col items-center space-y-6"
            style={{ backgroundColor: themeColor }}>
            <div className="w-32 h-32 mb-4">
              <img
                src={info?.profile}
                alt="- no profile"
                className="w-full h-full rounded-full border-4 border-gray-100 object-cover"
              />
            </div>

            <div className="w-full mt-6 space-y-6">
              <Contact info={info} />
              <Education />
              <Skills />
              <Languages />
            </div>
          </div>

          {/* Right Content */}
          <div className="md:w-2/3 bg-white p-10 space-y-10">
            <div className="mb-6 border-b border-gray-300 pb-4">
              <h1 className="text-4xl font-bold leading-tight">
                {info?.fullName || (
                  <p className="text-white-600 text-sm">No Name added yet.</p>
                )}
              </h1>
              <p className="text-xl text-gray-600 mt-1">
                {info?.jobTitle || (
                  <p className="text-white-600 text-sm">
                    No Job-title added yet.
                  </p>
                )}
              </p>
            </div>

            <Summary themeColor={themeColor} />
            <WorkExperience themeColor={themeColor} />
            <Projects themeColor={themeColor} />
            <Certificates themeColor={themeColor} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumePreview;
