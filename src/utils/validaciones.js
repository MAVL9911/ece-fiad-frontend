export const validarFechaNoFutura = (fecha) => {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const fechaValidar = new Date(fecha);
    return fechaValidar <= hoy;
};

export const validarFechaFutura = (fecha) => {
    const ahora = new Date();
    const fechaValidar = new Date(fecha);
    return fechaValidar > ahora;
};

export const formatearFecha = (fecha) => {
    if (!fecha) return '—';
    return new Date(fecha).toLocaleDateString('es-ES', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
};

export const formatearFechaHora = (fecha) => {
    if (!fecha) return '—';
    return new Date(fecha).toLocaleString('es-ES', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
};

export const obtenerColorEstado = (estado) => {
    switch (estado) {
        case 1: return 'bg-warning text-dark';   // Pendiente
        case 2: return 'bg-primary text-white';   // Confirmada
        case 3: return 'bg-danger text-white';    // Cancelada
        case 4: return 'bg-success text-white';   // Completada
        case 5: return 'bg-secondary text-white'; // NoAsistio
        default: return 'bg-secondary text-white';
    }
};

export const obtenerNombreEstado = (estado) => {
    switch (estado) {
        case 1: return 'Pendiente';
        case 2: return 'Confirmada';
        case 3: return 'Cancelada';
        case 4: return 'Completada';
        case 5: return 'No asistió';
        default: return 'Desconocido';
    }
};