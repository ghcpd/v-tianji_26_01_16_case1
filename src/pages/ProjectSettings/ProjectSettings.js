import React from 'react';
import { useSelector } from 'react-redux';

const ProjectSettings = () => {
  const project = useSelector(state => state.projects.currentProject);

  if (!project) {
    return <div>No project selected</div>;
  }

  return (
    <div>
      <h1>Project Settings</h1>
      <div>
        <h2>{project.name}</h2>
        <p>Settings configuration coming soon...</p>
      </div>
    </div>
  );
};

export default ProjectSettings;
