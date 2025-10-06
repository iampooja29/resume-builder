import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Editor from "./pages/Editor";
import Preview from "./pages/Preview";
import PersonalInfoForm from "./widgets/ResumeFormSteps/PersonalInfo";
import SummaryForm from "./widgets/ResumeFormSteps/Summary";
import ExperienceForm from "./widgets/ResumeFormSteps/Experience";
import EducationForm from "./widgets/ResumeFormSteps/Education";
import SkillsForm from "./widgets/ResumeFormSteps/Skills";
import LanguagesForm from "./widgets/ResumeFormSteps/Languages";
import CertificatesForm from "./widgets/ResumeFormSteps/Certificates";
import ProjectsForm from "./widgets/ResumeFormSteps/Projects";

import { ResumeProvider } from "./context/ResumeContext";

function App() {
  return (
    <ResumeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Dashboard />} />

          <Route path="/editor/:id" element={<Editor />}>
            <Route path="personal-info" element={<PersonalInfoForm />} />
            <Route path="summary" element={<SummaryForm />} />
            <Route path="languages" element={<LanguagesForm />} />
            <Route path="skills" element={<SkillsForm />} />
            <Route path="education" element={<EducationForm />} />
            <Route path="experience" element={<ExperienceForm />} />
            <Route path="certificates" element={<CertificatesForm />} />
            <Route path="projects" element={<ProjectsForm />} />
          </Route>

          <Route path="/preview/:id" element={<Preview />} />
        </Routes>
      </Router>
    </ResumeProvider>
  );
}

export default App;
