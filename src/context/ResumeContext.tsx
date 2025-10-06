import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import { v4 as uuidv4 } from "uuid";
import { saveToLocalStorage, loadFromLocalStorage } from "../utils/localStorageHelpers";
import type {
  Resume,
  PersonalInfo,
  Summary,
  Experience,
  Education,
  Skill,
  Languages,
  Certificate,
  Project
} from "../types/resume";

import {
  updatePersonalInfoHelper,
  updateThemeHelper,
  updateSummaryHelper,
  updateExperiencesHelper,
  updateEducationsHelper,
  updateSkillsHelper,
  updateLanguagesHelper,
  updateCertificatesHelper,
  updateProjectsHelper
} from "../utils/resumeHelpers";

interface ResumeContextType {
  resumes: Resume[];
  addResume: (title: string) => Resume;
  deleteResume: (id: string) => void;
  getResumeById: (id: string) => Resume | undefined;

  // Update functions
  updatePersonalInfo: (id: string, personalInfo: PersonalInfo) => void;
  updateTheme: (id: string, themeColor: string) => void;
  updateSummary: (id: string, summary: Summary) => void;
  updateExperiences: (id: string, experiences: Experience[]) => void;
  updateEducations: (id: string, educations: Education[]) => void;
  updateSkills: (id: string, skills: Skill[]) => void;
  updateLanguages: (id: string, languages: Languages) => void;
  updateCertificates: (id: string, certificates: Certificate[]) => void;
  updateProjects: (id: string, projects: Project[]) => void;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export const ResumeProvider = ({ children }: { children: ReactNode }) => {
  const [resumes, setResumes] = useState<Resume[]>(() =>
    loadFromLocalStorage<Resume[]>("resumes", [])
  );

  // Save to localStorage whenever resumes change
  useEffect(() => {
    saveToLocalStorage("resumes", resumes);
  }, [resumes]);

  // Add new resume
  const addResume = (title: string): Resume => {
    const newResume: Resume = {
      id: uuidv4(),
      title,
      personalInfo: {
        profile: "",
        fullName: "",
        jobTitle: "",
        phone: "",
        email: "",
        address: ""
      },
      summary: { content: "" },
      experiences: [],
      educations: [],
      skills: [],
      languages: { english: false, gujarati: false, hindi: false, others: [] },
      certificates: [],
      projects: [],
      themeColor: "" // default gray
    };
  
    setResumes((prev) => [...prev, newResume]);
    return newResume;
  };
  

  // Delete resume
  const deleteResume = (id: string) => {
    setResumes((prev) => prev.filter((resume) => resume.id !== id));
  };

  // Get resume by id
  const getResumeById = (id: string) => {
    return resumes.find((resume) => resume.id === id);
  };

  // ---------------- Update functions ----------------
  const updatePersonalInfo = (id: string, personalInfo: PersonalInfo) => {
    setResumes((prev) => updatePersonalInfoHelper(prev, id, personalInfo));
  };

  const updateTheme = (id: string, themeColor: string) => {
    setResumes((prev) => updateThemeHelper(prev, id, themeColor));
  };

  const updateSummary = (id: string, summary: Summary) => {
    setResumes((prev) => updateSummaryHelper(prev, id, summary));
  };

  const updateExperiences = (id: string, experiences: Experience[]) => {
    setResumes((prev) => updateExperiencesHelper(prev, id, experiences));
  };

  const updateEducations = (id: string, educations: Education[]) => {
    setResumes((prev) => updateEducationsHelper(prev, id, educations));
  };

  const updateSkills = (id: string, skills: Skill[]) => {
    setResumes((prev) => updateSkillsHelper(prev, id, skills));
  };

  const updateLanguages = (id: string, languages: Languages) => {
    setResumes((prev) => updateLanguagesHelper(prev, id, languages));
  };

  const updateCertificates = (id: string, certificates: Certificate[]) => {
    setResumes((prev) => updateCertificatesHelper(prev, id, certificates));
  };

  const updateProjects = (id: string, projects: Project[]) => {
    setResumes((prev) => updateProjectsHelper(prev, id, projects));
  };

  return (
    <ResumeContext.Provider
      value={{
        resumes,
        addResume,
        deleteResume,
        getResumeById,
        updatePersonalInfo,
        updateTheme,
        updateSummary,
        updateExperiences,
        updateEducations,
        updateSkills,
        updateLanguages,
        updateCertificates,
        updateProjects
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useResume = () => {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error("useResume must be used within ResumeProvider");
  }
  return context;
};
