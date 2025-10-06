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

// ---------------- Update Personal Info ----------------
export function updatePersonalInfoHelper(
  resumes: Resume[],
  id: string,
  personalInfo: PersonalInfo
): Resume[] {
  const updated: Resume[] = [];
  for (let i = 0; i < resumes.length; i++) {
    const resume = resumes[i];
    if (resume.id === id) {
      updated.push({ ...resume, personalInfo });
    } else {
      updated.push(resume);
    }
  }
  return updated;
}

// ---------------- Update Theme Color ----------------
export function updateThemeHelper(
  resumes: Resume[],
  id: string,
  themeColor: string
): Resume[] {
  const updated: Resume[] = [];
  for (let i = 0; i < resumes.length; i++) {
    const resume = resumes[i];
    if (resume.id === id) {
      updated.push({ ...resume, themeColor });
    } else {
      updated.push(resume);
    }
  }
  return updated;
}

// ---------------- Update Summary ----------------
export function updateSummaryHelper(
  resumes: Resume[],
  id: string,
  summary: Summary
): Resume[] {
  const updated: Resume[] = [];
  for (let i = 0; i < resumes.length; i++) {
    const resume = resumes[i];
    if (resume.id === id) {
      updated.push({ ...resume, summary });
    } else {
      updated.push(resume);
    }
  }
  return updated;
}

// ---------------- Update Experiences ----------------
export function updateExperiencesHelper(
  resumes: Resume[],
  id: string,
  experiences: Experience[]
): Resume[] {
  const updated: Resume[] = [];
  for (let i = 0; i < resumes.length; i++) {
    const resume = resumes[i];
    if (resume.id === id) {
      updated.push({ ...resume, experiences });
    } else {
      updated.push(resume);
    }
  }
  return updated;
}

// ---------------- Update Educations ----------------
export function updateEducationsHelper(
  resumes: Resume[],
  id: string,
  educations: Education[]
): Resume[] {
  const updated: Resume[] = [];
  for (let i = 0; i < resumes.length; i++) {
    const resume = resumes[i];
    if (resume.id === id) {
      updated.push({ ...resume, educations });
    } else {
      updated.push(resume);
    }
  }
  return updated;
}

// ---------------- Update Skills ----------------
export function updateSkillsHelper(
  resumes: Resume[],
  id: string,
  skills: Skill[]
): Resume[] {
  const updated: Resume[] = [];
  for (let i = 0; i < resumes.length; i++) {
    const resume = resumes[i];
    if (resume.id === id) {
      updated.push({ ...resume, skills });
    } else {
      updated.push(resume);
    }
  }
  return updated;
}

// ---------------- Update Languages ----------------
export function updateLanguagesHelper(
  resumes: Resume[],
  id: string,
  languages: Languages
): Resume[] {
  const updated: Resume[] = [];
  for (let i = 0; i < resumes.length; i++) {
    const resume = resumes[i];
    if (resume.id === id) {
      updated.push({ ...resume, languages });
    } else {
      updated.push(resume);
    }
  }
  return updated;
}

// ---------------- Update Certificates ----------------
export function updateCertificatesHelper(
  resumes: Resume[],
  id: string,
  certificates: Certificate[]
): Resume[] {
  const updated: Resume[] = [];
  for (let i = 0; i < resumes.length; i++) {
    const resume = resumes[i];
    if (resume.id === id) {
      updated.push({ ...resume, certificates });
    } else {
      updated.push(resume);
    }
  }
  return updated;
}

// ---------------- Update Projects ----------------
export function updateProjectsHelper(
  resumes: Resume[],
  id: string,
  projects: Project[]
): Resume[] {
  const updated: Resume[] = [];
  for (let i = 0; i < resumes.length; i++) {
    const resume = resumes[i];
    if (resume.id === id) {
      updated.push({ ...resume, projects });
    } else {
      updated.push(resume);
    }
  }
  return updated;
}
