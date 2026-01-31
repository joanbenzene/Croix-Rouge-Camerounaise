import { useTheme } from '../contexts/ThemeContext';
import { useEffect, useState } from 'react';

const ThemeDebugger = () => {
  const { theme, setTheme } = useTheme();
  const [htmlClasses, setHtmlClasses] = useState('');

  useEffect(() => {
    // Mettre à jour les classes HTML toutes les 500ms
    const interval = setInterval(() => {
      setHtmlClasses(document.documentElement.className);
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-50 bg-white dark:bg-gray-800 border-2 border-red-500 p-4 rounded-lg shadow-2xl max-w-xs">
      <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">🎨 Theme Debugger</h3>
      
      <div className="space-y-2 text-sm">
        <div>
          <strong className="text-gray-700 dark:text-gray-300">Thème actuel:</strong>
          <span className="ml-2 px-2 py-1 bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 rounded">
            {theme}
          </span>
        </div>
        
        <div>
          <strong className="text-gray-700 dark:text-gray-300">HTML Classes:</strong>
          <code className="ml-2 px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded text-xs">
            {htmlClasses || 'aucune'}
          </code>
        </div>
        
        <div>
          <strong className="text-gray-700 dark:text-gray-300">localStorage:</strong>
          <code className="ml-2 px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded text-xs">
            {localStorage.getItem('dashboard-theme') || 'vide'}
          </code>
        </div>
      </div>
      
      <div className="mt-4 flex gap-2">
        <button
          onClick={() => setTheme('light')}
          className="flex-1 px-3 py-2 bg-yellow-400 text-black rounded hover:bg-yellow-500 font-medium"
        >
          ☀️ Clair
        </button>
        <button
          onClick={() => setTheme('dark')}
          className="flex-1 px-3 py-2 bg-gray-900 text-white rounded hover:bg-black font-medium"
        >
          🌙 Sombre
        </button>
      </div>
      
      <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
        Ce panneau teste le thème en temps réel
      </div>
    </div>
  );
};

export default ThemeDebugger;
