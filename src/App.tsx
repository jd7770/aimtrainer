import { Github, Download, Gamepad2, Target } from 'lucide-react';
import './App.css';

function App() {
  const screenshots = [
    { src: '/images/Captura de pantalla 2026-03-23 210908.png', alt: 'Menú de dificultad' },
    { src: '/images/Captura de pantalla 2026-03-23 211005.png', alt: 'Ajustes de velocidad y tiempo' },
    { src: '/images/Captura de pantalla 2026-03-23 211028.png', alt: 'Ranking TOP' },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Background Pattern */}
      <div className="fixed inset-0 opacity-5">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(rgba(220, 38, 38, 0.3) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(220, 38, 38, 0.3) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        {/* Hero Section with Logo */}
        <section className="min-h-[60vh] flex flex-col items-center justify-center px-4 py-16">
          {/* Logo */}
          <div className="mb-12 animate-fade-in">
            <img 
              src="/images/Logo.png" 
              alt="AIM TREINER Logo" 
              className="w-full max-w-2xl h-auto drop-shadow-[0_0_30px_rgba(220,38,38,0.5)]"
            />
          </div>

          {/* Tagline */}
          <div className="flex items-center gap-3 text-gray-400 mb-8">
            <Target className="w-5 h-5 text-red-600" />
            <span className="text-lg tracking-widest uppercase">Entrenador de Puntería</span>
            <Target className="w-5 h-5 text-red-600" />
          </div>
        </section>

        {/* Download & Screenshots Section */}
        <section className="px-4 py-16 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            
            {/* Download Section */}
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-1 h-12 bg-gradient-to-b from-red-600 to-red-900 rounded-full"></div>
                <h2 className="text-4xl md:text-5xl font-bold text-red-600 tracking-tight">
                  Descargar aquí
                </h2>
              </div>
              
              <p className="text-gray-400 text-lg leading-relaxed">
                Mejora tu puntería con AIM TREINER. Un entrenador de aim gratuito con múltiples niveles de dificultad, ajustes personalizables y sistema de ranking.
              </p>

              <a 
                href="https://github.com/jd7770/AIM-Treiner"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-4 px-8 py-5 bg-gradient-to-r from-red-700 via-red-600 to-red-700 rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(220,38,38,0.4)]"
              >
                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                
                <Github className="w-8 h-8 text-white" />
                <div className="text-left">
                  <div className="text-xs text-red-200 uppercase tracking-wider">Disponible en</div>
                  <div className="text-xl font-bold text-white">GitHub</div>
                </div>
                <Download className="w-6 h-6 text-white ml-4 group-hover:translate-y-1 transition-transform" />
              </a>

              {/* Features */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="flex items-center gap-3 p-4 bg-gray-900/50 rounded-lg border border-gray-800">
                  <Gamepad2 className="w-6 h-6 text-red-500" />
                  <span className="text-gray-300 text-sm">3 Niveles de dificultad</span>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gray-900/50 rounded-lg border border-gray-800">
                  <Target className="w-6 h-6 text-red-500" />
                  <span className="text-gray-300 text-sm">Ajustes de velocidad</span>
                </div>
              </div>
            </div>

            {/* Screenshots Section */}
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-1 h-12 bg-gradient-to-b from-gray-500 to-gray-700 rounded-full"></div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-300 tracking-tight">
                  Capturas
                </h2>
              </div>

              <div className="grid gap-6">
                {screenshots.map((screenshot, index) => (
                  <div 
                    key={index}
                    className="group relative overflow-hidden rounded-xl border-2 border-gray-800 hover:border-red-600/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(220,38,38,0.2)]"
                  >
                    <img 
                      src={screenshot.src}
                      alt={screenshot.alt}
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-4 left-4">
                        <span className="text-white font-medium text-sm bg-red-600/80 px-3 py-1 rounded-full">
                          {screenshot.alt}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-4 border-t border-gray-900">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <img src="/images/Logo.png" alt="AIM TREINER" className="h-8 w-auto" />
            </div>
            <p className="text-gray-600 text-sm">
              © 2026 AIM TREINER. Desarrollado por jd7770.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
