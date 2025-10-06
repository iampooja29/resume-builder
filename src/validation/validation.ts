import * as yup from "yup";

// ---------------- Personal Information ----------------
export const PersonalInfoSchema = yup.object({
  profile: yup.string().required("Profile image is required"),
  fullName: yup.string().required("Full name is required"),
  jobTitle: yup.string().required("Job title is required"),
  phone: yup
    .string()
    .matches(/^\+?\d{10,15}$/, "Invalid phone number")
    .required("Phone is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  address: yup.string().required("Address is required"),
});

// ---------------- Summary ----------------
export const SummarySchema = yup.object({
  content: yup.string().required("Summary cannot be empty"),
});

// ---------------- Experience ----------------
export const ExperienceSchema = yup.object({
  id: yup.string().required(),
  position: yup.string().required(),
  company: yup.string().required(),
  city: yup.string().required(),
  state: yup.string().required(),
  startDate: yup.date().required("Start date is required"),
  endDate: yup.date().required("End date is required"),
  summary: yup.string(),
});

// ---------------- Education ----------------
export const EducationSchema = yup.object({
  id: yup.string().required(),
  university: yup.string().required(),
  degree: yup.string().required(),
  startDate: yup.date().required(),
  endDate: yup.date().required(),
});

// ---------------- Skills ----------------
export const SkillSchema = yup.object({
  id: yup.string().required(),
  name: yup.string().required(),
  rating: yup.number().min(1).max(5).required(),
});

// ---------------- Languages ----------------
export const LanguagesSchema = yup.object({
  english: yup.boolean().required(),
  gujarati: yup.boolean().required(),
  hindi: yup.boolean().required(),
  others: yup.array().of(yup.string()).optional(),
});

// ---------------- Certificates ----------------
export const CertificateSchema = yup.object({
  id: yup.string().required(),
  title: yup.string().required(),
  issuer: yup.string().required(),
  date: yup.date().required(),
});

// ---------------- Projects ----------------
export const ProjectSchema = yup.object({
  id: yup.string().required(),
  title: yup.string().required(),
  description: yup.string().required(),
  link: yup.string().url().optional(),
});

// ---------------- Resume ----------------
export const ResumeSchema = yup.object({
  id: yup.string().required(),
  title: yup.string().required(),
  personalInfo: PersonalInfoSchema.optional(),
  summary: SummarySchema.optional(),
  experiences: yup.array().of(ExperienceSchema).optional(),
  educations: yup.array().of(EducationSchema).optional(),
  skills: yup.array().of(SkillSchema).optional(),
  languages: LanguagesSchema.optional(),
  certificates: yup.array().of(CertificateSchema).optional(),
  projects: yup.array().of(ProjectSchema).optional(),
  themeColor: yup.string().optional(),
});
