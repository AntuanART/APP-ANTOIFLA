import { useMemo, useState } from 'react';
import ServiceChips from './ServiceChips.jsx';

function WorkList({ works, onRemove, onServicesChange }) {
  const [serviceDrafts, setServiceDrafts] = useState({});

  const typeColorMap = useMemo(
    () => ({
      Eléctrica: 'badge-electric',
      Sanitaria: 'badge-sanitary',
      Climatización: 'badge-hvac',
      Solar: 'badge-solar',
      Telecomunicaciones: 'badge-telecom',
    }),
    []
  );

  const handleServiceInputChange = (id, value) => {
    setServiceDrafts((current) => ({ ...current, [id]: value }));
  };

  const handleAddService = (id) => {
    const draft = (serviceDrafts[id] ?? '').trim();
    if (!draft) return;

    const work = works.find((item) => item.id === id);
    if (!work) return;

    onServicesChange(id, [...work.services, draft]);
    setServiceDrafts((current) => ({ ...current, [id]: '' }));
  };

  const handleRemoveService = (id, serviceToRemove) => {
    const work = works.find((item) => item.id === id);
    if (!work) return;

    onServicesChange(
      id,
      work.services.filter((service) => service !== serviceToRemove)
    );
  };

  if (!works.length) {
    return <p className="empty-state">Aún no has registrado obras. Añade la primera usando el formulario.</p>;
  }

  return (
    <div className="work-list">
      {works.map((work) => (
        <article key={work.id} className="work-card">
          <div className="work-card__header">
            <div>
              <h3>{work.name}</h3>
              <p className="work-location">{work.location}</p>
            </div>
            <span className={`work-badge ${typeColorMap[work.type] || ''}`}>{work.type}</span>
          </div>

          <div className="work-card__body">
            <h4>Servicios</h4>
            <ServiceChips
              services={work.services}
              onRemove={(service) => handleRemoveService(work.id, service)}
            />
            <div className="form-inline">
              <input
                value={serviceDrafts[work.id] ?? ''}
                onChange={(event) => handleServiceInputChange(work.id, event.target.value)}
                placeholder="Añade un servicio personalizado"
              />
              <button type="button" className="btn-secondary" onClick={() => handleAddService(work.id)}>
                Añadir
              </button>
            </div>
          </div>

          <footer className="work-card__footer">
            <button type="button" className="btn-danger" onClick={() => onRemove(work.id)}>
              Eliminar obra
            </button>
          </footer>
        </article>
      ))}
    </div>
  );
}

export default WorkList;
