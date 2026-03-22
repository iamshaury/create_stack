import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-black flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl transform hover:scale-105 transition-all duration-300">
        <div className="flex flex-col items-center space-y-6 text-center">
          <div className="w-24 h-24 bg-gradient-to-tr from-cyan-400 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg animate-pulse">
            <span className="text-4xl font-bold text-white">🚀</span>
          </div>

          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Hello World!
          </h1>

          <p className="text-gray-300 text-lg leading-relaxed">
            Welcome to your new <span className="text-cyan-400 font-semibold">Create Stack</span> application.
            Tailwind CSS is now fully configured and ready for action.
          </p>

          <div className="flex gap-4">
            <div className="px-4 py-2 bg-white/5 rounded-full border border-white/10 text-xs text-cyan-300 font-mono">
              React
            </div>
            <div className="px-4 py-2 bg-white/5 rounded-full border border-white/10 text-xs text-purple-300 font-mono">
              Tailwind
            </div>
            <div className="px-4 py-2 bg-white/5 rounded-full border border-white/10 text-xs text-blue-300 font-mono">
              Vite
            </div>
          </div>

          <button className="mt-8 px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl shadow-lg hover:shadow-cyan-500/50 hover:brightness-110 active:scale-95 transition-all">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
