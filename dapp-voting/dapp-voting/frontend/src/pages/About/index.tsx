function About() {
  return (
    <div className="container mx-auto p-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-6 text-center">Acerca de Proyectos Voting DApp</h1>
        
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">Nuestra misión</h2>
          <p className="text-gray-700 mb-4">
            Proyectos Voting DApp es una aplicación descentralizada construida sobre la blockchain de Stacks
            que permite a los usuarios votar por proyectos de manera transparente y segura.
          </p>
          <p className="text-gray-700">
            Utilizamos contratos inteligentes escritos en Clarity para garantizar que cada voto sea
            contabilizado de manera justa y que los resultados sean inmutables.
          </p>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">Tecnologías utilizadas</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>React 18 - Para la interfaz de usuario</li>
            <li>Vite - Como herramienta de construcción</li>
            <li>TailwindCSS - Para el diseño y estilos</li>
            <li>Stacks.js - Para interactuar con la blockchain de Stacks</li>
            <li>Clarity - Lenguaje de contratos inteligentes de Stacks</li>
          </ul>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold mb-4">Contacto</h2>
          <p className="text-gray-700">
            Si tienes alguna pregunta o sugerencia, no dudes en contactarnos a través de nuestras redes sociales.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;