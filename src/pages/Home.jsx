import modules from "../data/modules";
import ModuleCard from "../components/ModuleCard";

function Home() {
  return (
    <div className="container">

      <h1 className="heading">
        Beginner + Rookie DSA Module
      </h1>

      <div className="grid">

        {modules.map((module) => (
          <ModuleCard
            key={module.id}
            module={module}
          />
        ))}

      </div>

    </div>
  );
}

export default Home;