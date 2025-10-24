import React from "react";
import { Plus, Trash2, GraduationCap, Sparkles } from "lucide-react";

const EducationForm = ({ data, onChange }) => {
  // ➕ Add a new education entry
  const addEducation = () => {
    const newEducation = {
      institution: "",
      degree: "",
      field: "",
      graduation_date: "",
      gpa: "",
      description: "",
    };
    onChange([...data, newEducation]);
  };

  // ❌ Remove an education entry
  const removeEducation = (index) => {
    const updatedEducation = data.filter((_, i) => i !== index);
    onChange(updatedEducation);
  };

  // ✏️ Update a field inside a specific education entry
  const updateEducation = (index, field, value) => {
    const updatedEducation = [...data];
    updatedEducation[index] = {
      ...updatedEducation[index],
      [field]: value,
    };
    onChange(updatedEducation);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
            <GraduationCap className="w-5 h-5 text-blue-600" />
            Education
          </h3>
          <p className="text-sm text-gray-500">
            Add your educational background and achievements.
          </p>
        </div>

        <button
          onClick={addEducation}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          Add Education
        </button>
      </div>

      {/* Empty State */}
      {data.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <GraduationCap className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p>No Education Added.</p>
          <p className="text-sm">Click “Add Education” to get started.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {data.map((education, index) => (
            <div
              key={index}
              className="p-4 border border-gray-200 rounded-lg space-y-3"
            >
              <div className="flex justify-between items-start">
                <h4 className="font-medium text-gray-800">
                  Education #{index + 1}
                </h4>
                <button
                  className="text-red-500 hover:text-red-700 transition-colors"
                  onClick={() => removeEducation(index)}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Education Inputs */}
              <div className="grid md:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Institution Name"
                  className="px-3 py-2 text-sm rounded-lg border border-gray-300 w-full"
                  value={education.institution || ""}
                  onChange={(e) =>
                    updateEducation(index, "institution", e.target.value)
                  }
                />

                <input
                  type="text"
                  placeholder="Degree (e.g. Bachelor's in Computer Science)"
                  className="px-3 py-2 text-sm rounded-lg border border-gray-300 w-full"
                  value={education.degree || ""}
                  onChange={(e) =>
                    updateEducation(index, "degree", e.target.value)
                  }
                />

                <input
                  type="text"
                  placeholder="Field of Study"
                  className="px-3 py-2 text-sm rounded-lg border border-gray-300 w-full"
                  value={education.field || ""}
                  onChange={(e) =>
                    updateEducation(index, "field", e.target.value)
                  }
                />

                <input
                  type="month"
                  placeholder="Graduation Date"
                  className="px-3 py-2 text-sm rounded-lg border border-gray-300 w-full"
                  value={education.graduation_date || ""}
                  onChange={(e) =>
                    updateEducation(index, "graduation_date", e.target.value)
                  }
                />

                <input
                  type="text"
                  placeholder="GPA (optional)"
                  className="px-3 py-2 text-sm rounded-lg border border-gray-300 w-full"
                  value={education.gpa || ""}
                  onChange={(e) =>
                    updateEducation(index, "gpa", e.target.value)
                  }
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EducationForm;
