import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { obtenerCitaPorId } from '../../api/citasApi';
import LoadingSpinner from '../common/LoadingSpinner';
import ErrorAlert from '../common/ErrorAlert';
import { formatearFechaHora, obtenerColorEstado, obtenerNombreEstado } from '../../utils/validaciones';

const DetalleCita = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [cita, setCita] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        cargarCita();
    }, [id]);

    const cargarCita = async () => {
        try {
            setCargando(true);
            const res = await obtenerCitaPorId(id);
            setCita(res.data);
        } catch {
            setError('No se pudo cargar la cita.');
        } finally {
            setCargando(false);
        }
    };

    if (cargando) return <LoadingSpinner />;
    if (error) return <ErrorAlert mensaje={error} />;
    if (!cita) return null;

    return (
        <div className="card shadow-lg border-0 rounded-4">
            <div className="card-header bg-info text-white text-center rounded-top-4">
                <h4 className="mb-0">
                    <i className="fas fa-calendar-alt me-2"></i>Detalles de la Cita
                </h4>
            </div>
            <div className="card-body p-4">
                <div className="row mb-3">
                    <div className="col-md-6 mb-3">
                        <label className="fw-semibold text-muted">Paciente</label>
                        <p className="fw-bold bg-light p-2 rounded">{cita.nombrePaciente}</p>
                    </div>
                    <div className="col-md-6 mb-3">
                        <label className="fw-semibold text-muted">Doctor</label>
                        <p className="fw-bold bg-light p-2 rounded">{cita.nombreDoctor}</p>
                    </div>
                </div>
                <div className="row mb-3">
                    <div className="col-md-6 mb-3">
                        <label className="fw-semibold text-muted">Fecha y Hora</label>
                        <p className="fw-bold bg-light p-2 rounded">{formatearFechaHora(cita.fechaHora)}</p>
                    </div>
                    <div className="col-md-6 mb-3">
                        <label className="fw-semibold text-muted">Estado</label>
                        <p>
                            <span className={`badge fs-6 ${obtenerColorEstado(cita.estado)}`}>
                                {obtenerNombreEstado(cita.estado)}
                            </span>
                        </p>
                    </div>
                </div>
                <div className="row mb-3">
                    <div className="col-md-12 mb-3">
                        <label className="fw-semibold text-muted">Motivo</label>
                        <p className="fw-bold bg-light p-2 rounded">{cita.motivo}</p>
                    </div>
                </div>
                <div className="row mb-3">
                    <div className="col-md-12 mb-3">
                        <label className="fw-semibold text-muted">Notas</label>
                        <p className="fw-bold bg-light p-2 rounded">{cita.notas || '—'}</p>
                    </div>
                </div>
                <div className="d-flex justify-content-end gap-2 mt-3">
                    <button className="btn btn-secondary px-4" onClick={() => navigate('/citas')}>
                        <i className="fas fa-arrow-left me-1"></i> Volver
                    </button>
                    <button className="btn btn-primary px-4" onClick={() => navigate(`/citas/editar/${id}`)}>
                        <i className="fas fa-edit me-1"></i> Editar
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DetalleCita;