const LoadingSpinner = () => {
    return (
        <div className="d-flex justify-content-center align-items-center py-5">
            <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Cargando...</span>
            </div>
            <span className="ms-3 text-primary fw-semibold">Cargando...</span>
        </div>
    );
};

export default LoadingSpinner;