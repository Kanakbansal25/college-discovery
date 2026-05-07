import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CompareProvider } from './CompareContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CollegeDetail from './pages/CollegeDetail';
import Compare from './pages/Compare';
import Predictor from './pages/Predictor';
import './index.css';

export default function App() {
  return (
    <CompareProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/college/:id" element={<CollegeDetail />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/predict" element={<Predictor />} />
        </Routes>
      </BrowserRouter>
    </CompareProvider>
  );
}
