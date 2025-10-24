import React from "react";
import { Plus, Trash2, Sparkles, FolderCode } from "lucide-react";

const ProjectForm = ({ data, onChange }) => {
  // ➕ Add new project
  const addProject = () => {
    const newProject = {
      name: "",
      type: "",
      start_date: "",
      end_date: "",
      isCurrent: false,
      description: "",
    };
    onChange([...data, newProject]);
  };

  // ❌ Remove project
  const removeProject = (index) => {
    const updatedProjects = data.filter((_, i) => i !== index);
    onChange(updatedProjects);
  };

  // ✏️ Update project field
  const updateProject = (index, field, value) => {
    const updatedProjects = [...data];
    updatedProjects[index] = {
      ...updatedProjects[index],
      [field]: value,
    };
    onChange(updatedProjects);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
            <FolderCode className="w-5 h-5 text-green-600" />
            Projects
          </h3>
          <p className="text-sm text-gray-500">
            Add details about your personal or professional projects.
          </p>
        </div>
        <button
          onClick={addProject}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          Add Project
        </button>
      </div>

      {/* Empty state */}
      {data.length === 0 ? (
        <div className="text-center py-8 text-gray-500 border rounded-lg">
          <FolderCode className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p>No Projects Added.</p>
          <p className="text-sm">Click “Add Project” to add your first one.</p>
        </div>
      ) : (
        <div className="space-y-4 mt-6">
          {data.map((project, index) => (
            <div
              key={index}
              className="p-4 border border-gray-200 rounded-lg space-y-3"
            >
              <div className="flex justify-between items-start">
                <h4 className="font-medium text-gray-800">
                  Project #{index + 1}
                </h4>
                <button
                  className="text-red-500 hover:text-red-700 transition-colors"
                  onClick={() => removeProject(index)}
                >
                  <Trash2 className="size-4" />
                </button>
              </div>

              {/* Inputs */}
              <div className="grid md:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Project Name"
                  className="px-3 py-2 text-sm border border-gray-300 rounded-lg w-full"
                  value={project.name || ""}
                  onChange={(e) =>
                    updateProject(index, "name", e.target.value)
                  }
                />

                <input
                  type="text"
                  placeholder="Project Type (e.g., Web App, ML Model)"
                  className="px-3 py-2 text-sm border border-gray-300 rounded-lg w-full"
                  value={project.type || ""}
                  onChange={(e) =>
                    updateProject(index, "type", e.target.value)
                  }
                />

                <input
                  type="month"
                  className="px-3 py-2 text-sm border border-gray-300 rounded-lg w-full"
                  value={project.start_date || ""}
                  onChange={(e) =>
                    updateProject(index, "start_date", e.target.value)
                  }
                />

                <input
                  type="month"
                  className="px-3 py-2 text-sm border border-gray-300 rounded-lg w-full disabled:bg-gray-100"
                  disabled={project.isCurrent}
                  value={project.end_date || ""}
                  onChange={(e) =>
                    updateProject(index, "end_date", e.target.value)
                  }
                />
              </div>

              {/* Current checkbox */}
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={project.isCurrent || false}
                  onChange={(e) =>
                    updateProject(index, "isCurrent", e.target.checked)
                  }
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">
                  Currently Working on This Project
                </span>
              </label>

              {/* Description */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">
                    Project Description
                  </label>
                  <button className="flex items-center gap-1 px-3 py-1 text-xs font-medium bg-purple-100 text-purple-700 rounded hover:bg-purple-200 transition-colors whitespace-nowrap">
                    <Sparkles className="w-3 h-3" />
                    Enhance with AI
                  </button>
                </div>
                <textarea
                  className="w-full text-sm px-3 py-2 border border-gray-300 rounded-lg resize-none"
                  placeholder="Describe what you built, technologies used, and your contribution..."
                  rows={4}
                  value={project.description || ""}
                  onChange={(e) =>
                    updateProject(index, "description", e.target.value)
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

export default ProjectForm;
