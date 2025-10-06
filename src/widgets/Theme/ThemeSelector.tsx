import { useResume } from "../../context/ResumeContext";
import { useParams } from "react-router-dom";
import { FaPalette } from "react-icons/fa";

const themes = [
  { name: "Default", color: "#1f2937" }, // gray-900
  { name: "Blue", color: "#2563eb" }, // blue-600
  { name: "Green", color: "#16a34a" }, // green-600
  { name: "Purple", color: "#7c3aed" }, // purple-600
  { name: "Red", color: "#dc2626" }, // red-600
];

const ThemeSelector = () => {
  const { id } = useParams();
  const { updateTheme } = useResume();

  const handleThemeChange = (color: string) => {
    if (id) {
      updateTheme(id, color);
    }
  };

  return (
    <div className="mb-6">
      <h3 className="font-semibold mb-2 flex items-center gap-2">
        <FaPalette className="text-gray-700" /> Choose Theme
      </h3>
      <div className="flex gap-3">
        {themes.map((theme) => (
          <button
            key={theme.name}
            onClick={() => handleThemeChange(theme.color)}
            className="w-8 h-8 rounded-full border-2 hover:scale-110 transition-transform"
            style={{ backgroundColor: theme.color }}
            title={theme.name}
          />
        ))}
      </div>
    </div>
  );
};

export default ThemeSelector;
