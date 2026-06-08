import api from './axiosConfig';

export const obtenerEvoluciones = () => api.get('/evoluciones');
export const obtenerEvolucionPorId = (id) => api.get(`/evoluciones/${id}`);
export const obtenerEvolucionesPorHistoria = (idHistoria) => api.get(`/evoluciones/historia/${idHistoria}`);
export const crearEvolucion = (data) => api.post('/evoluciones', data);
export const actualizarEvolucion = (id, data) => api.put(`/evoluciones/${id}`, data);
export const eliminarEvolucion = (id) => api.delete(`/evoluciones/${id}`);