                                                                                                                              import React from 'react';
import './Card.css'; // Optional: for styling

function Card({ children }) {
  return (
    <div className="card">
      {children}
    </div>
  );
}

export default Card;