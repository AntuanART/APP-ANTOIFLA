import { useState } from 'react';
import ServiceChips from './ServiceChips.jsx';

const INITIAL_WORK = {
  name: '',
  location: '',
  type: 'Eléctrica',
  services: [],
};

function WorkForm({ onSubmit, workTypes }) {
  const [work, setWork] = useState(INITIAL_WORK);
  const [serviceInput, setServiceInput] = useState('');

  const resetForm = () => {
    setWork(INITIAL_WORK);
    setServiceInput('');
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setWork((current) => ({ ...current, [name]: value }));
  };

  const handleAddService = () => {
    const trimmed = serviceInput.trim();
    if (!trimmed) return;
    setWork((current) => ({ ...current, services: [...current.services, trimmed] }));
    setServiceInput('');
  };

  const handleRemoveService = (serviceToRemove) => {
    setWork((current) => ({
      ...current,
      services: current.services.filter((service) => service !== serviceToRemove),
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!work.name.trim() || !work.location.trim()) {
      return;
    }

    onSubmit(work);
    resetForm();
  };

  return (
    <form className="work-form" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="name">Nombre de la obra</label>
        <input
          id="name"
          name="name"
          value={work.name}
          onChange={handleChange}
          placeholder="Ej. Instalación eléctrica edificio A"
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="location">Ubicación</label>
        <input
          id="location"
          name="location"
          value={work.location}
          onChange={handleChange}
          placeholder="Ciudad, dirección o referencia"
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="type">Tipo de obra</label>
        <select id="type" name="type" value={work.type} onChange={handleChange}>
          {workTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="form-field">
        <label>Servicios asociados</label>
        <div className="form-inline">
          <input
            value={serviceInput}
            onChange={(event) => setServiceInput(event.target.value)}
            placeholder="Describe un servicio"
          />
          <button type="button" onClick={handleAddService} className="btn-secondary">
            Añadir
          </button>
        </div>
        <ServiceChips services={work.services} onRemove={handleRemoveService} />
      </div>

      <button type="submit" className="btn-primary">
        Registrar obra
      </button>
    </form>
  );
}

export default WorkForm;
