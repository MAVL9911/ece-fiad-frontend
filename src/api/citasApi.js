import api from './axiosConfig';

export const obtenerCitas = () => api.get('/citas');
export const obtenerCitaPorId = (id) => api.get(`/citas/${id}`);
export const crearCita = (data) => api.post('/citas', data);
export const actualizarCita = (id, data) => api.put(`/citas/${id}`, data);
export const eliminarCita = (id) => api.delete(`/citas/${id}`);