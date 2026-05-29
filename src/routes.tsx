import { Navigate, createBrowserRouter } from 'react-router-dom';

import { Layout } from './components/Layout';
import { Etapa1Dados } from './pages/Etapa1Dados';
import { Etapa2Preferencias } from './pages/Etapa2Preferencias';
import { Etapa3Confirmacao } from './pages/Etapa3Confirmacao';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Navigate to="/etapa-1" replace /> },
      { path: 'etapa-1', element: <Etapa1Dados /> },
      { path: 'etapa-2', element: <Etapa2Preferencias /> },
      { path: 'etapa-3', element: <Etapa3Confirmacao /> },
      { path: '*', element: <Navigate to="/etapa-1" replace /> },
    ],
  },
]);
