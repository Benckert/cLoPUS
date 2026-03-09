import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LandingPage } from './routes/LandingPage';
import { PresetSelector } from './routes/PresetSelector';
import { Studio } from './routes/Studio';
import { SharedExperience } from './routes/SharedExperience';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/presets" element={<PresetSelector />} />
        <Route path="/studio" element={<Studio />} />
        <Route path="/s/:seed" element={<SharedExperience />} />
      </Routes>
    </BrowserRouter>
  );
}
