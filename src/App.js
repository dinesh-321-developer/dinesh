import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

import Project from './Components/Project';
import Landingpage from './Components/display';
import Login from './Components/Login'; 
import Signup from './Components/Signup'; 
import Table from './Components/display'; 

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} /> 
        <Route path="/signup" element={<Signup />} />
        <Route path="/project" element={<Project />} />
        <Route path="/display" element={<Landingpage />} />
        <Route path="/table" element={<Table />} /> 
      </Routes>
    </Router>
  );
}

export default App;

