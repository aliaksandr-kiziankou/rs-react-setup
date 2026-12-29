import { createBrowserRouter, redirect, RouterProvider } from 'react-router';
import { RootLayout } from './layouts/RootLayout';
import { ProductsPage } from './pages/ProductsPage';
import { CartPage } from './pages/CartPage';

const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        index: true,
        loader: () => redirect('/products'),
      },
      {
        path: 'products',
        Component: ProductsPage,
      },
      {
        path: 'cart',
        Component: CartPage,
      },
    ],
  },
]);

export function App() {
  return <RouterProvider router={router} />;
}
