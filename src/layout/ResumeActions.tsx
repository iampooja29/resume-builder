import React from "react";
import { FaDownload, FaEye, FaArrowLeft } from "react-icons/fa";
import { useLocation, useNavigate } from "react-router-dom";

interface ResumeActionProps {
  onPreview: () => void;
  onDownload: () => void;
}

const ResumeAction: React.FunctionComponent<ResumeActionProps> = ({ onPreview, onDownload }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const isPreviewPage = location.pathname.includes("/preview/");

  return (
    <div className="flex space-x-4 mb-4">
      {!isPreviewPage ? (
        <button
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          onClick={onPreview}
        >
          <FaEye /> Preview
        </button>
      ) : (
        <button
          className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition"
          onClick={() => navigate(-1)}
        >
          <FaArrowLeft /> Back
        </button>
      )}

      <button
        className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
        onClick={onDownload}
      >
        <FaDownload /> Download
      </button>
    </div>
  );
};

export default ResumeAction;
