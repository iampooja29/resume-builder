// ---------------- Personal Information ----------------
export interface PersonalInfo {
  profile: string; // base64 image
  fullName: string;
  jobTitle: string;
  phone: string;
  email: string;
  address: string;
}

// ---------------- Summary ----------------
export interface Summary {
  content: string;
}

// ---------------- Professional Experience ----------------
export interface Experience {
  id: string; // unique
  position: string;
  company: string;
  city: string;
  state: string;
  startDate: string; // ISO string for calendar input
  endDate: string;   // ISO string for calendar input
  summary: string;
}

// ---------------- Education ----------------
export interface Education {
  id: string; // unique
  university: string;
  degree: string;
  percentage: string;
  startDate: string; // ISO string
  endDate: string;   // ISO string
}

// ---------------- Skills ----------------
export interface Skill {
  id: string; // unique
  name: string;
  rating: number; // 1 to 5 stars
}

// ---------------- Languages ----------------
export interface Languages {
  english: boolean;
  gujarati: boolean;
  hindi: boolean;
  others?: string[]; // custom languages
}

// ---------------- Certificates ----------------
export interface Certificate {
  id: string; // unique
  title: string;
  issuer: string;
  date: string; // ISO string
}

// ---------------- Projects ----------------
export interface Project {
  id: string; // unique
  title: string;
  description: string;
  link?: string;
}

// ---------------- Resume ----------------
export interface Resume {
  id: string;
  title: string;
  personalInfo?: PersonalInfo;
  summary?: Summary;
  experiences?: Experience[];
  educations?: Education[];
  skills?: Skill[];
  languages?: Languages;
  certificates?: Certificate[];
  projects?: Project[];
  themeColor?: string;
}
