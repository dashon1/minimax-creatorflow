import { Link } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function HomePage() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setDarkMode(isDark);
  }, []);

  const toggleDarkMode = () => {
    document.documentElement.classList.toggle('dark');
    setDarkMode(!darkMode);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Top Navigation */}
      <div className="fixed top-0 right-0 p-4">
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-lg bg-white dark:bg-gray-800 shadow-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          {darkMode ? <Sun className="h-5 w-5 text-yellow-500" /> : <Moon className="h-5 w-5 text-gray-700" />}
        </button>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl font-bold text-gray-900 dark:text-white mb-6">
            CreatorFlow Studio
          </h1>
          <p className="text-2xl text-gray-600 dark:text-gray-300 mb-12">
            Transform your n8n workflows into production-ready apps
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 mt-16">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
              <div className="text-6xl mb-4">🎥</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Video Generation</h3>
              <p className="text-gray-600 dark:text-gray-400">Create UGC-style videos with AI</p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
              <div className="text-6xl mb-4">🖼️</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Image Creation</h3>
              <p className="text-gray-600 dark:text-gray-400">Generate stunning product photos</p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
              <div className="text-6xl mb-4">💬</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">AI Chatbots</h3>
              <p className="text-gray-600 dark:text-gray-400">Deploy intelligent conversational agents</p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
              <div className="text-6xl mb-4">🎙️</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Podcast Creator</h3>
              <p className="text-gray-600 dark:text-gray-400">Convert content into audio podcasts</p>
            </div>
          </div>
          
          <div className="mt-12 space-x-4">
            <Link 
              to="/login"
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
            >
              Sign In
            </Link>
            <Link 
              to="/signup"
              className="inline-block bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 px-8 py-4 rounded-lg text-lg font-semibold border-2 border-blue-600 dark:border-blue-400 hover:bg-blue-50 dark:hover:bg-gray-700 transition"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
