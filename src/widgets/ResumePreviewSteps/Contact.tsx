import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Contact = ({ info }: { info: any }) => {
  return (
    <div>
      <h3 className="text-lg font-semibold uppercase tracking-wide mb-2 border-b border-gray-500 pb-1">
        Contact
      </h3>
      <p className="flex items-center gap-2 text-sm">
      <FaPhoneAlt /> {info?.phone  || "No Contact"}
      </p>
      <p className="flex items-center gap-2 text-sm">
        <FaEnvelope /> {info?.email || "No Email"}
      </p>
      <p className="flex items-center gap-2 text-sm">
        <FaMapMarkerAlt /> {info?.address || "No Address"}
      </p>
    </div>
  );
};

export default Contact;
