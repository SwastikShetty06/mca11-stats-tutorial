import React from 'react';
import { useParams } from 'react-router-dom';

export const TopicPage: React.FC = () => {
  const { moduleId, topicId } = useParams();
  return <div className="card"><h1>Topic {moduleId} / {topicId}</h1></div>;
};
