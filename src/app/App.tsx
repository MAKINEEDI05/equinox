import React from 'react';
import { RouterProvider } from 'react-router';
import { router } from './routes';
import { StoreProvider } from './store';
import { Toaster } from './components/ui/sonner';
import '../styles/theme.css';
import '../styles/fonts.css';

export default function App() {
  return (
    <StoreProvider>
      <RouterProvider router={router} />
      <Toaster />
    </StoreProvider>
  );
}
