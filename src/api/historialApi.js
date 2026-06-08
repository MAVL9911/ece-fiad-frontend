import api from './axiosConfig';

export const obtenerHistorial = () => api.get('/historial');
export const obtenerHistorialPorPaciente = (idPaciente) => api.get(`/historial/paciente/${idPaciente}`);