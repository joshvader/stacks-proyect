import VotingForm from '../../components/VotingForm';

function Home() {
  return (
    <div className="container mx-auto p-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Bienvenido a Proyectos Voting DApp</h1>
        <p className="text-xl text-gray-600">
          Una aplicación descentralizada para votar por tus proyectos favoritos utilizando la tecnología Stacks.
        </p>
      </div>
      
      <div className="bg-blue-50 p-6 rounded-lg mb-8">
        <h2 className="text-2xl font-bold mb-4">¿Cómo funciona?</h2>
        <ol className="list-decimal pl-6 space-y-2">
          <li>Conecta tu wallet de Stacks</li>
          <li>Explora los proyectos disponibles</li>
          <li>Vota por tus proyectos favoritos</li>
          <li>O crea tu propio proyecto para que otros voten</li>
        </ol>
      </div>
      
      <VotingForm />
    </div>
  );
}

export default Home;