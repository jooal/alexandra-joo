import './App.css';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkSection from './components/WorkSection';
import ThoughtsSection from './components/ThoughtsSection';
import ExtrasSection from './components/ExtrasSection';
import Footer from './components/Footer';
import ClickSpark from './components/ClickSpark';
import Apple from './pages/Apple';
import Fleetsmith from './pages/Fleetsmith';
import ProjectSection from './components/ProjectSection';

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <WorkSection />
      <ThoughtsSection />
      <ExtrasSection />
      <ProjectSection />
      <Footer />
    </>
  );
}

function App() {
  return (
    <ClickSpark sparkColor="#0C7BE4" sparkSize={10} sparkRadius={15} sparkCount={8} duration={400}>
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/apple" element={<Apple />} />
          <Route path="/fleetsmith" element={<Fleetsmith />} />
        </Routes>
      </div>
    </ClickSpark>
  );
}

export default App;
