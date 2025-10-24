import { Plus, Sparkles, X } from "lucide-react";
import React from "react";

const SkillsForm = ({ data, onChange }) => {
  const [newSkill, setNewSkill] = React.useState("");

  // ✅ Ensure data is a valid flat array
  const skillsArray = Array.isArray(data)
    ? data
    : Object.values(data || {}).flat().filter((item) => typeof item === "string");

  // ➕ Add new skill
  const addSkills = () => {
    const trimmed = newSkill.trim();
    if (trimmed && !skillsArray.includes(trimmed)) {
      onChange([...skillsArray, trimmed]);
      setNewSkill("");
    }
  };

  // ❌ Remove skill
  const removeSkill = (index) => {
    const updated = skillsArray.filter((_, i) => i !== index);
    onChange(updated);
  };

  // ⌨️ Add skill with Enter key
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkills();
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div>
        <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
          Skills
        </h3>
        <p className="text-sm text-gray-500">
          Add your technical and soft skills.
        </p>
      </div>

      {/* Input Field */}
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Enter a skill"
          className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          onChange={(e) => setNewSkill(e.target.value)}
          value={newSkill}
          onKeyDown={handleKeyPress}
        />
        <button
          onClick={addSkills}
          className="flex items-center gap-2 px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add
        </button>
      </div>

      {/* Skill Tags */}
      {skillsArray.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {skillsArray.map((skill, index) => (
            <span
              key={index}
              className="flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-lg text-sm"
            >
              {typeof skill === "string" ? skill : JSON.stringify(skill)}
              <button
                className="ml-1 hover:bg-blue-200 rounded-full p-0.5 transition-colors"
                onClick={() => removeSkill(index)}
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      ) : (
        <div className="text-center py-6 text-gray-500">
          <Sparkles className="w-10 h-10 mx-auto mb-2 text-gray-300" />
          <p>No Skills Added yet.</p>
          <p className="text-sm">
            Add your technical and soft skills above.
          </p>
        </div>
      )}

      {/* Tip Box */}
      <div className="bg-blue-50 p-3 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>Tip:</strong> Add 8–12 relevant skills. Include both technical
          (programming, tools) and soft skills (communication, teamwork, etc.).
        </p>
      </div>
    </div>
  );
};

export default SkillsForm;
