import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import LiveDemo from './pages/LiveDemo';
import TemplateViewer from './pages/TemplateViewer';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/demo/:id" element={<LiveDemo />} />
        <Route path="/demo" element={<LiveDemo />} />
        <Route path="/template/:id" element={<TemplateViewer />} />
      </Routes>
    </Router>
  );
}

export default App;
