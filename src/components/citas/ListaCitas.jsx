import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { obtenerCitas, eliminarCita } from '../../api/citasApi';
import { obtenerPacientesActivos } from '../../api/pacientesApi';
import LoadingSpinner from '../common/LoadingSpinner';
import ErrorAlert from '../common/ErrorAlert';
import { formatearFechaHora, obtenerColorEstado, obtenerNombreEstado } from '../../utils/validaciones';

const ListaCitas = () => {
    const navigate = useNavigate();
    const [citas, setCitas] = useState([]);
    const [citasFiltradas, setCitasFiltradas] = useState([]);
    const [pacientes, setPacientes] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);
    const [filtros, setFiltros] = useState({ paciente: '', estado: '', fecha: '' });

    useEffect(() => {
        cargarDatos();
    }, []);

    useEffect(() => {
        aplicarFiltros();
    }, [citas, filtros]);

    const cargarDatos = async () => {
        try {
            setCargando(true);
            const [resCitas, resPacientes] = await Promise.all([
                obtenerCitas(),
                obtenerPacientesActivos()
            ]);
            setCitas(resCitas.data);
            setPacientes(resPacientes.data);
        } catch (err) {
            setError('No se pudieron cargar las citas.');
        } finally {
            setCargando(false);
        }
    };

    const aplicarFiltros = () => {
        let resultado = [...citas];
        if (filtros.paciente)
            resultado = resultado.filter(c => c.idPaciente === parseInt(filtros.paciente));
        if (filtros.estado)
            resultado = resultado.filter(c => c.estado === parseInt(filtros.estado));
        if (filtros.fecha)
            resultado = resultado.filter(c => c.fechaHora?.startsWith(filtros.fecha));
        setCitasFiltradas(resultado);
    };

    const handleEliminar = async (id, nombrePaciente) => {
        if (!window.confirm(`¿Eliminar la cita de ${nombrePaciente}?`)) return;
        try {
            await eliminarCita(id);
            await cargarDatos();
        } catch {
            setError('Error al eliminar la cita.');
        }
    };

    if (cargando) return <LoadingSpinner />;
    if (error) return <ErrorAlert mensaje={error} />;

    return (
        <div className="card shadow-lg border-0 rounded-4">
            <div className="card-header bg-primary text-white rounded-top-4">
                <div className="d-flex justify-content-between align-items-center">
                    <h4 className="mb-0">
                        <i className="fas fa-calendar-alt me-2"></i>Listado de Citas
                    </h4>
                    <button className="btn btn-success" onClick={() => navigate('/citas/nueva')}>
                        <i className="fas fa-plus-circle me-1"></i> Nueva Cita
                    </button>
                </div>
            </div>
            <div className="card-body">
                {/* Filtros */}
                <div className="row mb-3">
                    <div className="col-md-4 mb-2">
                        <select className="form-select"
                            value={filtros.paciente}
                            onChange={e => setFiltros({ ...filtros, paciente: e.target.value })}>
                            <option value="">-- Filtrar por paciente --</option>
                            {pacientes.map(p => (
                                <option key={p.id} value={p.id}>
                                    {p.nombres} {p.apellidos}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="col-md-4 mb-2">
                        <select className="form-select"
                            value={filtros.estado}
                            onChange={e => setFiltros({ ...filtros, estado: e.target.value })}>
                            <option value="">-- Filtrar por estado --</option>
                            <option value="1">Pendiente</option>
                            <option value="2">Confirmada</option>
                            <option value="3">Cancelada</option>
                            <option value="4">Completada</option>
                            <option value="5">No asistió</option>
                        </select>
                    </div>
                    <div className="col-md-4 mb-2">
                        <input type="date" className="form-control"
                            value={filtros.fecha}
                            onChange={e => setFiltros({ ...filtros, fecha: e.target.value })} />
                    </div>
                </div>

                {citasFiltradas.length === 0 ? (
                    <div className="alert alert-info text-center">
                        <i className="fas fa-info-circle me-2"></i>No hay citas registradas.
                    </div>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-hover align-middle">
                            <thead className="table-light">
                                <tr>
                                    <th>Paciente</th>
                                    <th>Doctor</th>
                                    <th>Fecha y Hora</th>
                                    <th>Motivo</th>
                                    <th>Estado</th>
                                    <th className="text-center">Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {citasFiltradas.map(cita => (
                                    <tr key={cita.id}>
                                        <td>{cita.nombrePaciente}</td>
                                        <td>{cita.nombreDoctor}</td>
                                        <td>{formatearFechaHora(cita.fechaHora)}</td>
                                        <td>{cita.motivo?.length > 40 ? cita.motivo.substring(0, 40) + '...' : cita.motivo}</td>
                                        <td>
                                            <span className={`badge ${obtenerColorEstado(cita.estado)}`}>
                                                {obtenerNombreEstado(cita.estado)}
                                            </span>
                                        </td>
                                        <td className="text-center">
                                            <button className="btn btn-sm btn-info me-1"
                                                onClick={() => navigate(`/citas/detalle/${cita.id}`)}>
                                                <i className="fas fa-eye"></i>
                                            </button>
                                            <button className="btn btn-sm btn-warning me-1"
                                                onClick={() => navigate(`/citas/editar/${cita.id}`)}>
                                                <i className="fas fa-edit"></i>
                                            </button>
                                            <button className="btn btn-sm btn-danger"
                                                onClick={() => handleEliminar(cita.id, cita.nombrePaciente)}>
                                                <i className="fas fa-trash-alt"></i>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ListaCitas;