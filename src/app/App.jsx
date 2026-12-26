import { QueryClientProvider } from '@tanstack/react-query';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Slide, ToastContainer } from 'react-toastify';
import { createQueryClient } from '../lib/queryClient.js';
import { routes } from './routes.jsx';

const router = createBrowserRouter(routes);
const queryClient = createQueryClient();

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <ToastContainer position="bottom-right" autoClose={4000} transition={Slide} hideProgressBar />
    </QueryClientProvider>
  );
}
