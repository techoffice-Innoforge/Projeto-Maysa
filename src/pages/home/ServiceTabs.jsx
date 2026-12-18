const services = [
  { id: 'familias', label: 'Para famílias' },
  { id: 'empresas', label: 'Para empresas' },
  { id: 'escolas', label: 'Para escolas' },
];

export function ServiceTabs({ activeService, onSelectService, tabRefs }) {
  function handleKeyDown(event, index) {
    const last = services.length - 1;
    const targetIndex = {
      ArrowRight: (index + 1) % services.length,
      ArrowLeft: (index + last) % services.length,
      Home: 0,
      End: last,
    }[event.key];
    if (typeof targetIndex !== 'number') return;

    event.preventDefault();
    const { id } = services[targetIndex];
    onSelectService(id);
    tabRefs.current[id].focus();
  }

  return (
    <div className="tabs" role="tablist" aria-label="Escolha seu público">
      {services.map(({ id, label }, index) => (
        <button
          key={id}
          ref={(button) => {
            tabRefs.current[id] = button;
          }}
          className="tab"
          role="tab"
          aria-selected={id === activeService}
          aria-controls={id}
          id={'tab-' + id}
          tabIndex={id === activeService ? 0 : -1}
          onClick={() => onSelectService(id)}
          onKeyDown={(event) => handleKeyDown(event, index)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export function ServicePanel({ id, hidden, children }) {
  return (
    <div
      className="service-panel"
      role="tabpanel"
      id={id}
      aria-labelledby={'tab-' + id}
      hidden={hidden}
    >
      {children}
    </div>
  );
}
