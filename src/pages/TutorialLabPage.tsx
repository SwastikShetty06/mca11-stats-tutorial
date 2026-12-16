import React from 'react';
import { useParams } from 'react-router-dom';

export const TutorialLabPage: React.FC = () => {
  const { tutorialId } = useParams();
  return <div className="card"><h1>Tutorial {tutorialId}</h1></div>;
};
