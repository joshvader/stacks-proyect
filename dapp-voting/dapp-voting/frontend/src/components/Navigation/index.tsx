import { Link } from 'react-router-dom';
import ConnectWallet from '../ConnectWallet';

function Navigation() {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-xl font-bold">Proyectos Voting DApp</div>
        <div className="flex items-center space-x-6">
          <Link to="/" className="hover:text-blue-300">Inicio</Link>
          <Link to="/projects" className="hover:text-blue-300">Proyectos</Link>
          <Link to="/about" className="hover:text-blue-300">Acerca de</Link>
          <ConnectWallet />
        </div>
      </div>
    </nav>
  );
}

export default Navigation;