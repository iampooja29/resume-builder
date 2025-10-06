import React, { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import { useNavigate, useParams } from "react-router-dom";
import { useResume } from "../../context/ResumeContext";
import type { Certificate, Resume } from "../../types/resume";

const CertificatesForm: React.FunctionComponent = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getResumeById, updateCertificates } = useResume();

  const resume: Resume | undefined = getResumeById(id || "");
  const [certificates, setCertificates] = useState<Certificate[]>([]);

  useEffect(() => {
    if (resume?.certificates) {
      setCertificates(resume.certificates);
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

  const handleAddCertificate = () => {
    setCertificates([
      ...certificates,
      {
        id: uuidv4(),
        title: "",
        issuer: "",
        date: "",
      },
    ]);
  };

  const handleRemoveCertificate = (id: string) => {
    const updated = certificates.filter((c) => c.id !== id);
    setCertificates(updated);
    updateCertificates(resume.id, updated);
  };

  const handleChange = (
    id: string,
    field: keyof Certificate,
    value: string
  ) => {
    const updated = certificates.map((c) =>
      c.id === id ? { ...c, [field]: value } : c
    );
    setCertificates(updated);
    updateCertificates(resume.id, updated);
  };

  const handleSave = () => {
    updateCertificates(resume.id, certificates);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">
        Step 7: Certificates (Optional)
      </h2>
      <p className="text-gray-600 mb-6">
        Add your certifications if you have any. Otherwise, you can skip.
      </p>

      <div className="space-y-6">
        {certificates.map((cert, index) => (
          <div
            key={cert.id}
            className="border p-4 rounded-lg shadow-sm bg-gray-50 relative">
            <h3 className="font-semibold mb-2">Certificate {index + 1}</h3>

            <input
              type="text"
              placeholder="Certificate Title"
              value={cert.title}
              onChange={(e) => handleChange(cert.id, "title", e.target.value)}
              className="w-full mb-3 p-2 border rounded"
            />

            <input
              type="text"
              placeholder="Issuer"
              value={cert.issuer}
              onChange={(e) => handleChange(cert.id, "issuer", e.target.value)}
              className="w-full mb-3 p-2 border rounded"
            />

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Date
              </label>
              <input
                type="date"
                value={cert.date}
                onChange={(e) => handleChange(cert.id, "date", e.target.value)}
                className="w-full p-2 border rounded"
              />
            </div>

            <button
              onClick={() => handleRemoveCertificate(cert.id)}
              className="absolute top-2 right-2 px-2 py-1 bg-red-500 text-white text-sm rounded">
              Remove
            </button>
          </div>
        ))}

        <button
          onClick={handleAddCertificate}
          className="px-4 py-2 border rounded-lg bg-gray-100 hover:bg-gray-200">
          + Add Certificate
        </button>
      </div>

      <div className="flex justify-between mt-8">
        <button
          onClick={() => navigate("../languages")}
          className="px-4 py-2 bg-gray-500 text-white rounded">
          Back
        </button>

        <div className="flex gap-4">
          <button
            onClick={() => {
              handleSave();
              navigate("/");
            }}
            className="px-4 py-2 bg-gray-500 text-white rounded">
            Save & Exit
          </button>

          <button
            onClick={() => {
              handleSave();
              navigate("../projects");
            }}
            className="px-4 py-2 bg-blue-500 text-white rounded">
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default CertificatesForm;
