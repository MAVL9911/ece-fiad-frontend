import { formatearFecha } from '../../utils/validaciones';

const ListaEvoluciones = ({ evoluciones }) => {
    if (!evoluciones || evoluciones.length === 0) {
        return (
            <div className="alert alert-info text-center">
                <i className="fas fa-info-circle me-2"></i>
                No hay evoluciones registradas para este paciente.
            </div>
        );
    }

    return (
        <div>
            <h5 className="mb-3">
                <i className="fas fa-chart-line me-2"></i>
                Evoluciones ({evoluciones.length})
            </h5>
            {evoluciones.map(evolucion => (
                <div key={evolucion.id} className="card shadow-sm border-0 rounded-4 mb-3">
                    <div className="card-header bg-light d-flex justify-content-between align-items-center">
                        <span className="fw-semibold">
                            <i className="fas fa-calendar-alt me-2 text-primary"></i>
                            {formatearFecha(evolucion.fecha)}
                        </span>
                        <span className="text-muted small">
                            <i className="fas fa-user-md me-1"></i>
                            {evolucion.nombreDoctor} — {evolucion.especialidadDoctor}
                        </span>
                    </div>
                    <div className="card-body p-3">
                        <div className="row">
                            <div className="col-md-6 mb-2">
                                <small className="text-muted fw-semibold">
                                    <i className="fas fa-stethoscope me-1"></i> Diagnóstico
                                </small>
                                <p className="mb-0">{evolucion.diagnostico}</p>
                            </div>
                            <div className="col-md-6 mb-2">
                                <small className="text-muted fw-semibold">
                                    <i className="fas fa-pills me-1"></i> Tratamiento
                                </small>
                                <p className="mb-0">{evolucion.tratamiento}</p>
                            </div>
                        </div>
                        {evolucion.notas && (
                            <div className="mt-2">
                                <small className="text-muted fw-semibold">
                                    <i className="fas fa-sticky-note me-1"></i> Notas
                                </small>
                                <p className="mb-0 text-muted">{evolucion.notas}</p>
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ListaEvoluciones;