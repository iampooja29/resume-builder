import { useParams } from "react-router-dom";
import { useResume } from "../../context/ResumeContext";

interface CertificatesProps {
  themeColor: string;
}

const Certificates: React.FunctionComponent<CertificatesProps> = ({ themeColor }) => {

  const { id } = useParams<{ id: string }>();
  const { getResumeById } = useResume();
  
  const resume = getResumeById(id || "");

  if (!resume){
    return null;
  }

  if (!resume.certificates || resume.certificates.length === 0) {
    return (
      <div>
        <h2 className="text-2xl font-bold mb-3" style={{ color: themeColor }}>
          Certificates
        </h2>
        <p className="text-white-600 text-sm">No certificates added yet.</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-3" style={{ color: themeColor }}>
        Certificates
      </h2>

      <div className="space-y-4 text-gray-700">
        {resume.certificates.map((cert) => (
          <div key={cert.id} className="mb-2">
            {cert.title && <div className="font-semibold text-lg">{cert.title}</div>}
            {cert.issuer && <div>{cert.issuer}</div>}
            {cert.date && (
              <div>
                {new Date(cert.date).toLocaleDateString("en-US", {
                  month: "long",
                  year: "numeric",
                })}
              </div>
            )}
          </div>
        ))}
      </div>

    </div>
  );
};

export default Certificates;
