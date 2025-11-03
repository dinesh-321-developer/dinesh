import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function Landingpage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { id, leafName, photo } = location.state || {};

  if (!photo) {
    return (
      <div>
        <p>No photo uploaded.</p>
        <button onClick={() => navigate('/')}>Go Back</button>
      </div>
    );
  }

  const photoURL = URL.createObjectURL(photo);

  return (
    <div style={{ padding: '30px' }}>
      <h2>Uploaded Leaf Details</h2>
      <p><strong>ID:</strong> {id}</p>
      <p><strong>Leaf Name:</strong> {leafName}</p>
      <img src={photoURL} alt="Uploaded Leaf" style={{ maxWidth: '400px', marginTop: '20px' }} />
    </div>
  );
}

export default Landingpage;
