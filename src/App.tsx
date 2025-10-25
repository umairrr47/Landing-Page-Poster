import { ThemeToggle } from './components/ThemeToggle';
import { Hero } from './components/Hero';
import { Benefits } from './components/Benefits';
import { Banner } from './components/Banner';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-indigo-950 to-purple-950 dark:from-slate-950 dark:via-indigo-950 dark:to-purple-950">
      <ThemeToggle />
      
      {/* Hero Section */}
      <Hero />
      
      {/* Benefits Section */}
      <Benefits />
      
      {/* Homepage Banner */}
      <div className="px-6">
        <Banner />
      </div>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}
