import { useState, useEffect } from 'react';
import { userSession } from '../ConnectWallet';
import { callReadOnlyFunction, cvToJSON } from '@stacks/transactions';
import { StacksTestnet } from '@stacks/network';

interface Project {
  id: number;
  name: string;
  description: string;
  owner: string;
  votes: number;
}

function ProjectList() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // En una implementación real, aquí cargaríamos los proyectos desde el contrato
    // Por ahora, usamos datos de ejemplo
    const mockProjects = [
      {
        id: 1,
        name: 'Proyecto 1',
        description: 'Descripción del proyecto 1',
        owner: 'ST1PQHQKV0RJXZFY1DGX8MNSNYVE3VGZJSRTPGZGM',
        votes: 5
      },
      {
        id: 2,
        name: 'Proyecto 2',
        description: 'Descripción del proyecto 2',
        owner: 'ST1PQHQKV0RJXZFY1DGX8MNSNYVE3VGZJSRTPGZGM',
        votes: 3
      }
    ];
    
    setProjects(mockProjects);
    setLoading(false);
  }, []);

  const handleVote = async (projectId: number) => {
    if (!userSession.isUserSignedIn()) {
      alert('Por favor, conecta tu wallet primero');
      return;
    }
    
    // Aquí iría la lógica para votar por un proyecto usando el contrato
    alert(`Votaste por el proyecto ${projectId}`);
  };

  if (loading) {
    return <div className="text-center p-8">Cargando proyectos...</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-6">Proyectos disponibles</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div key={project.id} className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold mb-2">{project.name}</h3>
            <p className="text-gray-600 mb-4">{project.description}</p>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">Votos: {project.votes}</span>
              <button
                onClick={() => handleVote(project.id)}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
              >
                Votar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProjectList;