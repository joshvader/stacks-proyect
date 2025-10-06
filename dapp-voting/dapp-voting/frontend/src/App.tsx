import { Link } from 'react-router-dom';
import './App.css';
import './futuristic-bg.css';

function App() {
  return (
    <div className="min-h-screen">
      {/* Fondo de video */}
      <div className="futuristic-background">
        <video 
          className="video-background" 
          autoPlay 
          loop 
          muted 
          playsInline
        >
          <source src="/src/assets/video/3141208-hd_1280_720_25fps.mp4" type="video/mp4" />
          Tu navegador no soporta videos HTML5.
        </video>
      </div>

      {/* Contenido de la aplicación */}
      <div className="content-wrapper">
        {/* Barra de navegación */}
        <nav className="bg-gray-800 bg-opacity-70 text-white p-4">
        <div className="container mx-auto flex justify-between items-center">
          <div className="text-xl font-bold">Proyectos Voting DApp</div>
          <div className="flex items-center space-x-6">
            <a href="#" className="hover:text-blue-300">Inicio</a>
            <a href="#" className="hover:text-blue-300">Proyectos</a>
            <Link to="/about" className="hover:text-blue-300">Acerca de</Link>
            {/* <a href="#" className="hover:text-blue-300">Acerca de</a> */}
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
              Conectar Wallet
            </button>
          </div>
        </div>
      </nav>

      {/* Contenido principal */}
      <main className="py-8">
        <div className="container mx-auto p-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 text-white">Bienvenido a Proyectos Voting DApp</h1>
            <p className="text-xl text-gray-200">
              Una aplicación descentralizada para votar por tus proyectos favoritos utilizando la tecnología Stacks.
            </p>
          </div>
          
          <div className="glass-card p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold mb-4 text-white">¿Cómo funciona?</h2>
            <ol className="list-decimal pl-6 space-y-2 text-gray-200">
              <li>Conecta tu wallet de Stacks</li>
              <li>Explora los proyectos disponibles</li>
              <li>Vota por tus proyectos favoritos</li>
              <li>O crea tu propio proyecto para que otros voten</li>
            </ol>
          </div>
          
          {/* Formulario de creación de proyecto */}
          <div className="max-w-md mx-auto glass-card p-6 mt-8">
            <h2 className="text-2xl font-bold mb-6 text-white">Crear nuevo proyecto</h2>
            <form>
              <div className="mb-4">
                <label className="block text-gray-200 text-sm font-bold mb-2" htmlFor="projectName">
                  Nombre del proyecto
                </label>
                <input
                  id="projectName"
                  type="text"
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline bg-opacity-80 bg-white"
                  placeholder="Nombre del proyecto"
                  required
                />
              </div>
              <div className="mb-6">
                <label className="block text-gray-200 text-sm font-bold mb-2" htmlFor="projectDescription">
                  Descripción
                </label>
                <textarea
                  id="projectDescription"
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline bg-opacity-80 bg-white"
                  placeholder="Descripción del proyecto"
                  rows={4}
                  required
                />
              </div>
              <div className="flex items-center justify-center">
                <button
                  type="submit"
                  className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full"
                >
                  Crear proyecto
                </button>
              </div>
            </form>
          </div>
          
          {/* Lista de proyectos */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6 text-center text-white">Proyectos disponibles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Proyecto 1 */}
              <div className="glass-card p-6">
                <h3 className="text-xl font-semibold mb-2 text-white">Proyecto 1</h3>
                <p className="text-gray-300 mb-4">Descripción del proyecto 1. Este es un ejemplo de un proyecto que podría ser votado.</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-300">Votos: 5</span>
                  <button
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                  >
                    Votar
                  </button>
                </div>
              </div>
              
              {/* Proyecto 2 */}
              <div className="glass-card p-6">
                <h3 className="text-xl font-semibold mb-2 text-white">Proyecto 2</h3>
                <p className="text-gray-300 mb-4">Descripción del proyecto 2. Otro ejemplo de un proyecto que podría ser votado.</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-300">Votos: 3</span>
                  <button
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                  >
                    Votar
                  </button>
                </div>
              </div>
              
              {/* Proyecto 3 */}
              <div className="glass-card p-6">
                <h3 className="text-xl font-semibold mb-2 text-white">Proyecto 3</h3>
                <p className="text-gray-300 mb-4">Descripción del proyecto 3. Un tercer ejemplo de proyecto para votar.</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-300">Votos: 7</span>
                  <button
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                  >
                    Votar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Pie de página */}
      <footer className="bg-gray-800 bg-opacity-70 text-white p-4 text-center">
        <p>© 2025 Proyectos Voting DApp - Construido con Stacks y Clarity</p>
      </footer>
      </div>
    </div>
  );
}

export default App;
