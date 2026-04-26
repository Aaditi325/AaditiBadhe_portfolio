import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { Contact } from "./components/Contact";
import "../styles/animations.css";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <Projects />
      <Skills />
      <Contact />

      <footer className="py-8 text-center text-gray-700 bg-gradient-to-r from-purple-50 to-blue-50 border-t border-purple-200">
        <p>© 2026 Aaditi Badhe. All rights reserved.</p>
      </footer>
    </div>
  );
}