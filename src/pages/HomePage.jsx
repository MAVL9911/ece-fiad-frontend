const HomePage = () => {
    return (
        <div className="text-center py-5">
            <i className="fas fa-hospital fa-5x text-primary mb-4"></i>
            <h1 className="display-4 fw-bold">Sistema ECE-FIAD</h1>
            <p className="lead text-muted">Gestión Clínica - Citas e Historial Clínico</p>
            <div className="row mt-5 justify-content-center">
                <div className="col-md-4 mb-3">
                    <div className="card shadow-sm border-0 rounded-4 h-100">
                        <div className="card-body text-center p-4">
                            <i className="fas fa-calendar-alt fa-3x text-primary mb-3"></i>
                            <h4>Citas Médicas</h4>
                            <p className="text-muted">Registra, consulta y gestiona las citas médicas</p>
                            <a href="/citas" className="btn btn-primary px-4">
                                <i className="fas fa-arrow-right me-1"></i> Ir a Citas
                            </a>
                        </div>
                    </div>
                </div>
                <div className="col-md-4 mb-3">
                    <div className="card shadow-sm border-0 rounded-4 h-100">
                        <div className="card-body text-center p-4">
                            <i className="fas fa-history fa-3x text-success mb-3"></i>
                            <h4>Historial Clínico</h4>
                            <p className="text-muted">Consulta y registra evoluciones por paciente</p>
                            <a href="/historial" className="btn btn-success px-4">
                                <i className="fas fa-arrow-right me-1"></i> Ir a Historial
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;