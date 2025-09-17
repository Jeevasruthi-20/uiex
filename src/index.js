import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import App from './App';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Calculator from './pages/Calculator';
import Shop from './pages/Shop';
import Counter from './pages/Counter';
import AddItem from './pages/AddItem';
import Weather from './pages/Weather';
import Placeholder from './pages/Placeholder';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}> 
          <Route index element={<Home />} />
          <Route path="exp1" element={<Home />} />
          <Route path="exp2" element={<Profile name="Kongu Cafe" location="Campus, Erode" />} />
          <Route path="exp3" element={<Calculator />} />
          <Route path="exp4/*" element={<Shop />} />
          <Route path="exp5" element={<Counter />} />
          <Route path="exp6" element={<AddItem />} />
          <Route path="exp7" element={<Weather />} />
          <Route path="exp8" element={<Placeholder title="Experiment 8" />} />
          <Route path="exp9" element={<Placeholder title="Experiment 9" />} />
          <Route path="exp10" element={<Placeholder title="Experiment 10" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
