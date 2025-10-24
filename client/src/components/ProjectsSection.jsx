import React from "react";

const ProjectsSection = ({ projects, accentColor }) => {
  if (!projects || projects.length === 0) return null;

  return (
    <section className="mt-6">
      <h2
        className="text-xl font-semibold mb-2"
        style={{ color: accentColor }}
      >
        Projects
      </h2>
      <div className="space-y-4">
        {projects.map((project, index) => (
          <div key={index} className="border-b pb-2">
            <p className="font-medium text-gray-800">{project.name}</p>
            {project.type && (
              <p className="text-gray-600 text-sm">{project.type}</p>
            )}
            <p className="text-gray-500 text-xs">
              {project.start_date} - {project.isCurrent ? "Present" : project.end_date}
            </p>
            {project.description && (
              <p className="text-gray-700 text-sm mt-1">{project.description}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
