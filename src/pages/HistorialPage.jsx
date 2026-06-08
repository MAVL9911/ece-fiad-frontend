import { useState } from 'react';
import HistorialPaciente from '../components/historial/HistorialPaciente';
import NuevaEvolucion from '../components/historial/NuevaEvolucion';

const HistorialPage = () => {
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [pacienteSeleccionado, setPacienteSeleccionado] = useState(null);
    const [recargar, setRecargar] = useState(false);

    const handleEvolucionGuardada = () => {
        setMostrarFormulario(false);
        setRecargar(!recargar);
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2><i className="fas fa-history me-2"></i>Historial Clínico</h2>
                {pacienteSeleccionado && !mostrarFormulario && (
                    <button
                        className="btn btn-success"
                        onClick={() => setMostrarFormulario(true)}>
                        <i className="fas fa-plus me-1"></i> Nueva Evolución
                    </button>
                )}
            </div>

            {mostrarFormulario && pacienteSeleccionado ? (
                <NuevaEvolucion
                    paciente={pacienteSeleccionado}
                    onGuardado={handleEvolucionGuardada}
                    onCancelar={() => setMostrarFormulario(false)}
                />
            ) : (
                <HistorialPaciente
                    onPacienteSeleccionado={setPacienteSeleccionado}
                    recargar={recargar}
                />
            )}
        </div>
    );
};

export default HistorialPage;