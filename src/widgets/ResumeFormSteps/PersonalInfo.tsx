import { useParams, useNavigate } from "react-router-dom";
import { useResume } from "../../context/ResumeContext";
import { useState, useEffect } from "react";
import type { PersonalInfo } from "../../types/resume";

const PersonalInfoForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getResumeById, updatePersonalInfo } = useResume();

  const resume = getResumeById(id || "");

  const [formData, setFormData] = useState<PersonalInfo>({
    profile: "",
    fullName: "",
    jobTitle: "",
    phone: "",
    email: "",
    address: "",
  });

  // Load existing data
  useEffect(() => {
    if (resume && resume.personalInfo) {
      setFormData(resume.personalInfo);
    }
  }, [resume]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const newData = { ...formData, [name]: value };
    setFormData(newData);
    if (id){
      updatePersonalInfo(id, newData);
    }
  };

  // Handle profile image upload
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file){
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (reader.result) {
        const newData = { ...formData, profile: reader.result.toString() };
        setFormData(newData);
        if (id){
          updatePersonalInfo(id, newData);
        } 
      }
    };
    reader.readAsDataURL(file);
  };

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

  return (
    <div className="p-6 max-w-2xl mx-auto bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">Step 1: Personal Information</h2>
      <p className="text-gray-600 mb-6">
        Add your personal Information.
      </p>

      {/* Image Preview */}
      {formData.profile && (
        <div className="mb-4">
          <img
            src={formData.profile}
            alt="Profile Preview"
            className="w-24 h-24 rounded-full object-cover border"
          />
        </div>
      )}

      <div className="space-y-4">
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          name="jobTitle"
          placeholder="Designation / Job Title"
          value={formData.jobTitle}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          name="address"
          placeholder="Address / Location"
          value={formData.address}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
      </div>

      <div className="flex justify-between mt-6">

        <button
          onClick={() => navigate("/")}
          className="px-4 py-2 bg-gray-500 text-white rounded">
          Save & Exit
        </button>

        <button
          onClick={() => navigate(`../summary`)}
          className="px-4 py-2 bg-blue-500 text-white rounded">
          Next
        </button>

      </div>
    </div>
  );
};

export default PersonalInfoForm;