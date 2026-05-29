import { RouterProvider } from 'react-router-dom';

import { InscricaoProvider } from './contexts/InscricaoProvider';
import { router } from './routes';

export default function App() {
  return (
    <InscricaoProvider>
      <RouterProvider router={router} />
    </InscricaoProvider>
  );
}
