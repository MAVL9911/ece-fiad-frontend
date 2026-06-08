import api from './axiosConfig';

export const obtenerPacientes = () => api.get('/pacientes');
export const obtenerPacientesActivos = () => api.get('/pacientes/activos');
export const obtenerPacientePorId = (id) => api.get(`/pacientes/${id}`);