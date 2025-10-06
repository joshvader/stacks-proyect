import { useState } from 'react';
import { userSession } from '../ConnectWallet';

function VotingForm() {
  const [projectName, setProjectName] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!userSession.isUserSignedIn()) {
      alert('Por favor, conecta tu wallet primero');
      return;
    }
    
    if (!projectName || !projectDescription) {
      alert('Por favor, completa todos los campos');
      return;
    }
    
    setSubmitting(true);
    
    try {
      // Aquí iría la lógica para crear un nuevo proyecto usando el contrato
      alert(`Proyecto "${projectName}" creado con éxito`);
      setProjectName('');
      setProjectDescription('');
    } catch (error) {
      console.error('Error al crear el proyecto:', error);
      alert('Error al crear el proyecto');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6 mt-8">
      <h2 className="text-2xl font-bold mb-6">Crear nuevo proyecto</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="projectName">
            Nombre del proyecto
          </label>
          <input
            id="projectName"
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            placeholder="Nombre del proyecto"
            required
          />
        </div>
        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="projectDescription">
            Descripción
          </label>
          <textarea
            id="projectDescription"
            value={projectDescription}
            onChange={(e) => setProjectDescription(e.target.value)}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            placeholder="Descripción del proyecto"
            rows={4}
            required
          />
        </div>
        <div className="flex items-center justify-center">
          <button
            type="submit"
            disabled={submitting}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full"
          >
            {submitting ? 'Creando...' : 'Crear proyecto'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default VotingForm;