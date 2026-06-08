import { useState, useEffect } from 'react';
import { obtenerPacientesActivos } from '../../api/pacientesApi';
import { obtenerHistorialPorPaciente } from '../../api/historialApi';
import { obtenerEvolucionesPorHistoria } from '../../api/evolucionesApi';
import LoadingSpinner from '../common/LoadingSpinner';
import ErrorAlert from '../common/ErrorAlert';
import ListaEvoluciones from './ListaEvoluciones';

const HistorialPaciente = ({ onPacienteSeleccionado, recargar }) => {
    const [pacientes, setPacientes] = useState([]);
    const [pacienteId, setPacienteId] = useState('');
    const [historial, setHistorial] = useState(null);
    const [evoluciones, setEvoluciones] = useState([]);
    const [cargandoPacientes, setCargandoPacientes] = useState(true);
    const [cargandoHistorial, setCargandoHistorial] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        cargarPacientes();
    }, []);

    useEffect(() => {
        if (pacienteId) cargarHistorial();
    }, [pacienteId, recargar]);

    const cargarPacientes = async () => {
        try {
            const res = await obtenerPacientesActivos();
            setPacientes(res.data);
        } catch {
            setError('Error al cargar los pacientes.');
        } finally {
            setCargandoPacientes(false);
        }
    };

    const cargarHistorial = async () => {
        try {
            setCargandoHistorial(true);
            setError(null);
            const resHistorial = await obtenerHistorialPorPaciente(pacienteId);
            setHistorial(resHistorial.data);

            if (resHistorial.data?.id) {
                const resEvoluciones = await obtenerEvolucionesPorHistoria(resHistorial.data.id);
                setEvoluciones(resEvoluciones.data);
            } else {
                setEvoluciones([]);
            }
        } catch {
            setHistorial(null);
            setEvoluciones([]);
            setError('Este paciente no tiene historia clínica registrada.');
        } finally {
            setCargandoHistorial(false);
        }
    };

    const handlePacienteChange = (e) => {
        const id = e.target.value;
        setPacienteId(id);
        if (id) {
            const paciente = pacientes.find(p => p.id === parseInt(id));
            onPacienteSeleccionado(paciente ? { ...paciente, idHistoria: historial?.id } : null);
        } else {
            onPacienteSeleccionado(null);
            setHistorial(null);
            setEvoluciones([]);
        }
    };

    if (cargandoPacientes) return <LoadingSpinner />;

    return (
        <div>
            <div className="card shadow-sm border-0 rounded-4 mb-4">
                <div className="card-body p-4">
                    <label className="form-label fw-semibold fs-5">
                        <i className="fas fa-user me-2"></i>Seleccione un Paciente
                    </label>
                    <select className="form-select form-select-lg"
                        value={pacienteId}
                        onChange={handlePacienteChange}>
                        <option value="">-- Seleccione un paciente --</option>
                        {pacientes.map(p => (
                            <option key={p.id} value={p.id}>
                                {p.nombres} {p.apellidos} — {p.numeroDocumento}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {error && <ErrorAlert mensaje={error} />}

            {cargandoHistorial && <LoadingSpinner />}

            {historial && !cargandoHistorial && (
                <div>
                    <div className="card shadow-sm border-0 rounded-4 mb-4 border-start border-success border-4">
                        <div className="card-body p-3">
                            <h5 className="text-success">
                                <i className="fas fa-file-medical me-2"></i>Historia Clínica
                            </h5>
                            <div className="row">
                                <div className="col-md-4">
                                    <small className="text-muted">Fecha Apertura</small>
                                    <p className="fw-bold">{new Date(historial.fechaApertura).toLocaleDateString('es-ES')}</p>
                                </div>
                                <div className="col-md-4">
                                    <small className="text-muted">Alergias</small>
                                    <p className="fw-bold">{historial.alergias || '—'}</p>
                                </div>
                                <div className="col-md-4">
                                    <small className="text-muted">Antecedentes Familiares</small>
                                    <p className="fw-bold">{historial.antecedentesFamiliares || '—'}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ListaEvoluciones evoluciones={evoluciones} />
                </div>
            )}
        </div>
    );
};

export default HistorialPaciente;