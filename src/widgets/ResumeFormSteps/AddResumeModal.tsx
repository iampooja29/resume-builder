import { useState } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (title: string) => void;
}

const AddResumeModal: React.FunctionComponent<ModalProps> = ({ isOpen, onClose, onSave }) => {
  const [title, setTitle] = useState("");

  if (!isOpen){
    return null;
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white p-6 rounded-xl shadow-lg w-96">
        <h2 className="text-lg font-bold mb-4">Create New Resume</h2>
        <input
          type="text"
          placeholder="Enter resume title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border rounded p-2 mb-4"/>
        <div className="flex justify-end space-x-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-gray-300">
            Cancel
          </button>
          <button
            onClick={() => {
              if (title.trim()) {
                onSave(title);
                setTitle("");
              }
            }}
            className="px-4 py-2 rounded bg-blue-500 text-white">
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddResumeModal;
