import React from 'react';
import { Link } from 'react-router-dom';

export const NotFound: React.FC = () => (
  <div className="card">
    <h1>Page Not Found</h1>
    <p>The requested page does not exist.</p>
    <Link to="/">Return Home</Link>
  </div>
);
