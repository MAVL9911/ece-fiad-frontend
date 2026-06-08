import { useState, useEffect } from 'react';
import { crearEvolucion } from '../../api/evolucionesApi';
import { obtenerHistorialPorPaciente } from '../../api/historialApi';
import ErrorAlert from '../common/ErrorAlert';
import LoadingSpinner from '../common/LoadingSpinner';
import { validarFechaNoFutura } from '../../utils/validaciones';

const NuevaEvolucion = ({ paciente, onGuardado, onCancelar }) => {
    const [doctores, setDoctores] = useState([]);
    const [idHistoria, setIdHistoria] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [guardando, setGuardando] = useState(false);
    const [error, setError] = useState(null);
    const [erroresValidacion, setErroresValidacion] = useState({});

    const [form, setForm] = useState({
        idHistoriaClinica: 0,
        idDoctor: 0,
        fecha: new Date().toISOString().split('T')[0],
        diagnostico: '',
        tratamiento: '',
        notas: '',
        activo: true
    });

    useEffect(() => {
        cargarDatos();
    }, [paciente]);

    const cargarDatos = async () => {
        try {
            setCargando(true);
            const resHistorial = await obtenerHistorialPorPaciente(paciente.id);
            setIdHistoria(resHistorial.data.id);
            setForm(prev => ({ ...prev, idHistoriaClinica: resHistorial.data.id }));

            const resDoctores = await fetch('https://localhost:7236/api/doctores');
            const data = await resDoctores.json();
            setDoctores(data);
        } catch {
            setError('Error al cargar los datos necesarios.');
        } finally {
            setCargando(false);
        }
    };

    const validar = () => {
        const errores = {};
        if (!form.idDoctor || form.idDoctor === 0)
            errores.idDoctor = 'Debe seleccionar un doctor';
        if (!form.fecha)
            errores.fecha = 'La fecha es obligatoria';
        else if (!validarFechaNoFutura(form.fecha))
            errores.fecha = 'La fecha no puede ser futura';
        if (!form.diagnostico || form.diagnostico.trim().length === 0)
            errores.diagnostico = 'El diagnóstico es obligatorio';
        if (!form.tratamiento || form.tratamiento.trim().length === 0)
            errores.tratamiento = 'El tratamiento es obligatorio';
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
            await crearEvolucion(form);
            onGuardado();
        } catch (err) {
            setError('Error al guardar la evolución: ' + (err.response?.data || err.message));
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
        <div className="card shadow-lg border-0 rounded-4">
            <div className="card-header bg-success text-white">
                <h5 className="mb-0">
                    <i className="fas fa-plus me-2"></i>
                    Nueva Evolución — {paciente.nombres} {paciente.apellidos}
                </h5>
            </div>
            <div className="card-body p-4">
                {error && <ErrorAlert mensaje={error} />}
                <form onSubmit={handleSubmit}>
                    <div className="row">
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
                        <div className="col-md-6 mb-3">
                            <label className="form-label fw-semibold">
                                <i className="fas fa-calendar-alt me-1"></i> Fecha
                            </label>
                            <input type="date" name="fecha" className="form-control"
                                value={form.fecha}
                                onChange={handleChange} />
                            {erroresValidacion.fecha && (
                                <small className="text-danger">{erroresValidacion.fecha}</small>
                            )}
                        </div>
                    </div>
                    <div className="mb-3">
                        <label className="form-label fw-semibold">
                            <i className="fas fa-stethoscope me-1"></i> Diagnóstico
                        </label>
                        <textarea name="diagnostico" className="form-control" rows="3"
                            placeholder="Describa el diagnóstico..."
                            value={form.diagnostico}
                            onChange={handleChange} />
                        <small className="text-muted">
                            {form.diagnostico?.length || 0} / 500 caracteres
                        </small>
                        {erroresValidacion.diagnostico && (
                            <small className="text-danger d-block">{erroresValidacion.diagnostico}</small>
                        )}
                    </div>
                    <div className="mb-3">
                        <label className="form-label fw-semibold">
                            <i className="fas fa-pills me-1"></i> Tratamiento
                        </label>
                        <textarea name="tratamiento" className="form-control" rows="3"
                            placeholder="Describa el tratamiento..."
                            value={form.tratamiento}
                            onChange={handleChange} />
                        <small className="text-muted">
                            {form.tratamiento?.length || 0} / 500 caracteres
                        </small>
                        {erroresValidacion.tratamiento && (
                            <small className="text-danger d-block">{erroresValidacion.tratamiento}</small>
                        )}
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
                            {form.notas?.length || 0} / 1000 caracteres
                        </small>
                    </div>
                    <div className="d-flex justify-content-end gap-2 mt-3">
                        <button type="button" className="btn btn-secondary px-4"
                            onClick={onCancelar}>
                            <i className="fas fa-times me-1"></i> Cancelar
                        </button>
                        <button type="submit" className="btn btn-success px-4"
                            disabled={guardando}>
                            {guardando ? (
                                <><span className="spinner-border spinner-border-sm me-2"></span>Guardando...</>
                            ) : (
                                <><i className="fas fa-save me-1"></i> Guardar Evolución</>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default NuevaEvolucion;