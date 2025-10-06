import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useResume } from "../../context/ResumeContext";
import type { Languages, Resume } from "../../types/resume";

const LanguagesForm = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getResumeById, updateLanguages } = useResume();

  const resume: Resume | undefined = getResumeById(id || "");

  const [languages, setLanguages] = useState<Languages>({
    english: false,
    gujarati: false,
    hindi: false,
    others: [],
  });

  const [otherInput, setOtherInput] = useState("");
  const [otherInputVisible, setOtherInputVisible] = useState(false);

  useEffect(() => {
    if (resume?.languages) {
      setLanguages(resume.languages);
      setOtherInputVisible((resume.languages.others?.length ?? 0) > 0);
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

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;

    if (name === "other") {
      setOtherInputVisible(checked);
    } else {
      setLanguages((prev) => {
        const updated: Languages = { ...prev, [name]: checked };
        if (id){
          updateLanguages(id, updated);
        }
        return updated;
      });
    }
  };

  const addOtherLanguage = () => {
    if (!otherInput.trim()) 
      return;
    
    setLanguages((prev) => {
      const updated: Languages = {
        ...prev,
        others: [...(prev.others || []), otherInput.trim()],
      };
      if (id){
        updateLanguages(id, updated);
      } 
      return updated;
    });
    setOtherInput("");
  };

  const deleteOtherLanguage = (index: number) => {
    setLanguages((prev) => {
      const updated: Languages = {
        ...prev,
        others: prev.others?.filter((_, i) => i !== index) || [],
      };
      if (id){
        updateLanguages(id, updated);
      }
      return updated;
    });
  };

  const clearOtherLanguages = () => {
    setLanguages((prev) => {
      const updated: Languages = { ...prev, others: [] };
      if (id){
        updateLanguages(id, updated);
      }
      return updated;
    });
    setOtherInputVisible(false);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">Step 6: Languages</h2>
      <p className="text-gray-600 mb-6">
        Add language which you known.
      </p>

      <div className="space-y-2">
        {/* Standard languages */}
        {["english", "hindi", "gujarati"].map((lang) => (
          <label key={lang} className="flex items-center space-x-2">
            <input
              type="checkbox"
              name={lang}
              checked={languages[lang as keyof Languages] as boolean}
              onChange={handleCheckboxChange}/>
            <span>{lang.charAt(0).toUpperCase() + lang.slice(1)}</span>
          </label>
        ))}

        {/* Other language */}
        <div>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              name="other"
              checked={otherInputVisible}
              onChange={handleCheckboxChange}/>
            <span>Other</span>
          </label>

          {otherInputVisible && (
            <div className="flex space-x-2 mt-2">
              <input
                type="text"
                className="border rounded px-2 py-1 flex-1"
                placeholder="Add other language"
                value={otherInput}
                onChange={(e) => setOtherInput(e.target.value)}/>

              <button
                type="button"
                className="bg-blue-500 text-white px-3 py-1 rounded"
                onClick={addOtherLanguage}>
                Add
              </button>

              <button
                type="button"
                className="bg-gray-500 text-white px-3 py-1 rounded"
                onClick={clearOtherLanguages}>
                Clear All
              </button>
            </div>
          )}

          {/* List of added languages */}
          {(languages.others?.length ?? 0) > 0 && (
            <ul className="list-disc list-inside mt-2 text-sm text-gray-700">
              {languages.others!.map((lang: string, index: number) => (
                <li key={index} className="flex justify-between items-center">
                  <span>{lang}</span>

                  <button
                    type="button"
                    className="text-red-500 ml-2 text-sm"
                    onClick={() => deleteOtherLanguage(index)}>
                    Delete
                  </button>

                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="flex justify-between mt-6">

        <button
          onClick={() => navigate(`../skills`)}
          className="px-4 py-2 bg-gray-500 text-white rounded">
          Back
        </button>

        <div className="flex gap-4">
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 bg-gray-500 text-white rounded">
            Save & Exit
          </button>

          <button
            onClick={() => navigate(`../certificates`)}
            className="px-4 py-2 bg-blue-500 text-white rounded">
            Next
          </button>
          
        </div>
      </div>
    </div>
  );
};

export default LanguagesForm;
