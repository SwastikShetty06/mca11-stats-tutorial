import React from 'react';
import { useParams } from 'react-router-dom';

export const ModulePage: React.FC = () => {
  const { moduleId } = useParams();
  return <div className="card"><h1>Module {moduleId}</h1></div>;
};
