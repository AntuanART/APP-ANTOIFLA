import { useState } from 'react';
import WorkForm from './components/WorkForm.jsx';
import WorkList from './components/WorkList.jsx';

const WORK_TYPES = [
  'Eléctrica',
  'Sanitaria',
  'Climatización',
  'Solar',
  'Telecomunicaciones',
];

function App() {
  const [works, setWorks] = useState([]);

  const addWork = (work) => {
    setWorks((current) => [
      ...current,
      {
        ...work,
        id: crypto.randomUUID(),
        services: work.services.filter((service) => service.trim() !== ''),
      },
    ]);
  };

  const removeWork = (id) => {
    setWorks((current) => current.filter((work) => work.id !== id));
  };

  const updateWorkServices = (id, services) => {
    setWorks((current) =>
      current.map((work) =>
        work.id === id ? { ...work, services: services.filter((s) => s.trim() !== '') } : work
      )
    );
  };

  return (
    <div className="app">
      <header className="app__header">
        <h1>Gestor de Obras</h1>
        <p>Registra y administra las obras y servicios asociados de tu empresa.</p>
      </header>

      <main className="app__content">
        <section className="panel">
          <h2>Nueva obra</h2>
          <WorkForm onSubmit={addWork} workTypes={WORK_TYPES} />
        </section>

        <section className="panel">
          <h2>Obras registradas</h2>
          <WorkList works={works} onRemove={removeWork} onServicesChange={updateWorkServices} />
        </section>
      </main>
    </div>
  );
}

export default App;
