import { Routes, Route } from 'react-router-dom';
import ListaCitas from '../components/citas/ListaCitas';
import FormularioCita from '../components/citas/FormularioCita';
import DetalleCita from '../components/citas/DetalleCita';

const CitasPage = () => {
    return (
        <Routes>
            <Route path="/" element={<ListaCitas />} />
            <Route path="/nueva" element={<FormularioCita />} />
            <Route path="/editar/:id" element={<FormularioCita />} />
            <Route path="/detalle/:id" element={<DetalleCita />} />
        </Routes>
    );
};

export default CitasPage;