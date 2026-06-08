const ErrorAlert = ({ mensaje }) => {
    return (
        <div className="alert alert-danger d-flex align-items-center" role="alert">
            <i className="fas fa-exclamation-triangle me-2"></i>
            <span>{mensaje || 'Ha ocurrido un error inesperado.'}</span>
        </div>
    );
};

export default ErrorAlert;