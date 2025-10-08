function ServiceChips({ services, onRemove }) {
  if (!services.length) {
    return <p className="empty-services">No hay servicios registrados.</p>;
  }

  return (
    <ul className="chip-list">
      {services.map((service) => (
        <li key={service} className="chip">
          <span>{service}</span>
          <button type="button" onClick={() => onRemove(service)} aria-label={`Eliminar ${service}`}>
            ×
          </button>
        </li>
      ))}
    </ul>
  );
}

export default ServiceChips;
