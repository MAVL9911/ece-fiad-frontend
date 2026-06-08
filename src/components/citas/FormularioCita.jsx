import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { crearCita, actualizarCita, obtenerCitaPorId } from '../../api/citasApi';
import { obtenerPacientesActivos } from '../../api/pacientesApi';
import LoadingSpinner from '../common/LoadingSpinner';
import ErrorAlert from '../common/ErrorAlert';
import { validarFechaFutura } from '../../utils/validaciones';

const estadosCita = [
    { value: 1, label: 'Pendiente' },
    { value: 2, label: 'Confirmada' },
    { value: 3, label: 'Cancelada' },
    { value: 4, label: 'Completada' },
    { value: 5, label: 'No asistió' }
];

const FormularioCita = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const esEdicion = !!id;

    const [pacientes, setPacientes] = useState([]);
    const [doctores, setDoctores] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [guardando, setGuardando] = useState(false);
    const [error, setError] = useState(null);
    const [erroresValidacion, setErroresValidacion] = useState({});

    const [form, setForm] = useState({
        idPaciente: 0,
        idDoctor: 0,
        fechaHora: '',
        motivo: '',
        notas: '',
        estado: 1
    });

    useEffect(() => {
        cargarDatos();
    }, [id]);

    const cargarDatos = async () => {
        try {
            setCargando(true);
            const resPacientes = await obtenerPacientesActivos();
            setPacientes(resPacientes.data);

            // Cargar doctores desde el backend
            const resDoctores = await fetch('https://localhost:7236/api/doctores');
            const dataDoctores = await resDoctores.json();
            setDoctores(dataDoctores);

            if (esEdicion) {
                const resCita = await obtenerCitaPorId(id);
                const cita = resCita.data;
                setForm({
                    idPaciente: cita.idPaciente,
                    idDoctor: cita.idDoctor,
                    fechaHora: cita.fechaHora?.slice(0, 16) || '',
                    motivo: cita.motivo || '',
                    notas: cita.notas || '',
                    estado: cita.estado
                });
            }
        } catch {
            setError('Error al cargar los datos.');
        } finally {
            setCargando(false);
        }
    };

    const validar = () => {
        const errores = {};
        if (!form.idPaciente || form.idPaciente === 0)
            errores.idPaciente = 'Debe seleccionar un paciente';
        if (!form.idDoctor || form.idDoctor === 0)
            errores.idDoctor = 'Debe seleccionar un doctor';
        if (!form.fechaHora)
            errores.fechaHora = 'La fecha y hora son obligatorias';
        else if (!esEdicion && !validarFechaFutura(form.fechaHora))
            errores.fechaHora = 'La fecha de la cita debe ser futura';
        if (!form.motivo || form.motivo.trim().length < 5)
            errores.motivo = 'El motivo debe tener al menos 5 caracteres';
        return errores;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errores = validar();
        if (Object.keys(errores).length > 0) {
            setErroresValidacion(errores);
            return;
        }
        setErroresValidacion({});

        try {
            setGuardando(true);
            if (esEdicion) {
                await actualizarCita(id, { ...form, id: parseInt(id) });
            } else {
                await crearCita(form);
            }
            navigate('/citas');
        } catch (err) {
            if (err.response?.status === 409)
                setError('Ya existe una cita para ese paciente en esa fecha y hora.');
            else
                setError('Error al guardar la cita: ' + (err.response?.data || err.message));
        } finally {
            setGuardando(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    if (cargando) return <LoadingSpinner />;

    return (
        <div className="row justify-content-center">
            <div className="col-lg-8 col-md-10">
                <div className="card shadow-lg border-0 rounded-4">
                    <div className={`card-header ${esEdicion ? 'bg-warning text-dark' : 'bg-success text-white'}`}>
                        <h5 className="mb-0">
                            <i className={`fas ${esEdicion ? 'fa-edit' : 'fa-calendar-plus'} me-2`}></i>
                            {esEdicion ? 'Editar Cita' : 'Nueva Cita'}
                        </h5>
                    </div>
                    <div className="card-body p-4">
                        {error && <ErrorAlert mensaje={error} />}
                        <form onSubmit={handleSubmit}>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label fw-semibold">
                                        <i className="fas fa-user me-1"></i> Paciente
                                    </label>
                                    <select name="idPaciente" className="form-select"
                                        value={form.idPaciente}
                                        onChange={handleChange}>
                                        <option value="0">-- Seleccione un paciente --</option>
                                        {pacientes.map(p => (
                                            <option key={p.id} value={p.id}>
                                                {p.nombres} {p.apellidos}
                                            </option>
                                        ))}
                                    </select>
                                    {erroresValidacion.idPaciente && (
                                        <small className="text-danger">{erroresValidacion.idPaciente}</small>
                                    )}
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label fw-semibold">
                                        <i className="fas fa-user-md me-1"></i> Doctor
                                    </label>
                                    <select name="idDoctor" className="form-select"
                                        value={form.idDoctor}
                                        onChange={handleChange}>
                                        <option value="0">-- Seleccione un doctor --</option>
                                        {doctores.map(d => (
                                            <option key={d.id} value={d.id}>
                                                {d.nombres} {d.apellidos}
                                            </option>
                                        ))}
                                    </select>
                                    {erroresValidacion.idDoctor && (
                                        <small className="text-danger">{erroresValidacion.idDoctor}</small>
                                    )}
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label fw-semibold">
                                        <i className="fas fa-calendar-alt me-1"></i> Fecha y Hora
                                    </label>
                                    <input type="datetime-local" name="fechaHora"
                                        className="form-control"
                                        value={form.fechaHora}
                                        onChange={handleChange} />
                                    {erroresValidacion.fechaHora && (
                                        <small className="text-danger">{erroresValidacion.fechaHora}</small>
                                    )}
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label fw-semibold">
                                        <i className="fas fa-info-circle me-1"></i> Estado
                                    </label>
                                    <select name="estado" className="form-select"
                                        value={form.estado}
                                        onChange={handleChange}>
                                        {estadosCita.map(e => (
                                            <option key={e.value} value={e.value}>{e.label}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div className="mb-3">
                                <label className="form-label fw-semibold">
                                    <i className="fas fa-comment-medical me-1"></i> Motivo
                                </label>
                                <textarea name="motivo" className="form-control" rows="3"
                                    placeholder="Describa el motivo de la cita..."
                                    value={form.motivo}
                                    onChange={handleChange} />
                                <div className="d-flex justify-content-between">
                                    {erroresValidacion.motivo && (
                                        <small className="text-danger">{erroresValidacion.motivo}</small>
                                    )}
                                    <small className="text-muted ms-auto">
                                        {500 - (form.motivo?.length || 0)} caracteres restantes
                                    </small>
                                </div>
                            </div>
                            <div className="mb-3">
                                <label className="form-label fw-semibold">
                                    <i className="fas fa-sticky-note me-1"></i> Notas (opcional)
                                </label>
                                <textarea name="notas" className="form-control" rows="3"
                                    placeholder="Notas adicionales..."
                                    value={form.notas}
                                    onChange={handleChange} />
                                <small className="text-muted">
                                    {1000 - (form.notas?.length || 0)} caracteres restantes
                                </small>
                            </div>
                            <div className="d-flex justify-content-end gap-2 mt-3">
                                <button type="button" className="btn btn-secondary px-4"
                                    onClick={() => navigate('/citas')}>
                                    <i className="fas fa-times me-1"></i> Cancelar
                                </button>
                                <button type="submit"
                                    className={`btn px-4 ${esEdicion ? 'btn-primary' : 'btn-success'}`}
                                    disabled={guardando}>
                                    {guardando ? (
                                        <><span className="spinner-border spinner-border-sm me-2"></span>Guardando...</>
                                    ) : (
                                        <><i className="fas fa-save me-1"></i>{esEdicion ? 'Actualizar' : 'Guardar'}</>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FormularioCita;