import React, { useState } from 'react';
import ProjectList from '../components/projects/ProjectList';
import ProjectForm from '../components/projects/ProjectForm';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [refresh, setRefresh] = useState(false);

  const handleSave = () => {
    setSelectedProject(null);
    setRefresh(!refresh);
  };

  return (
    <div>
      <h1>Projects</h1>
      <ProjectForm project={selectedProject} onSave={handleSave} />
      <ProjectList key={refresh} />
    </div>
  );
};

export default Projects;
