import ProjectList from '../../components/ProjectList';

function Projects() {
  return (
    <div className="container mx-auto p-4">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4">Proyectos</h1>
        <p className="text-xl text-gray-600">
          Explora y vota por los proyectos disponibles
        </p>
      </div>
      
      <ProjectList />
    </div>
  );
}

export default Projects;