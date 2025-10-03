import './App.css';
import Header from './components/Head';
import Body from './components/Body';
import Footer from './components/Footer';
import Resmenu from './components/Resmenu';
import Cart from './components/Cart';

import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
} from 'react-router-dom';

// Layout WITH footer
function LayoutWithFooter() {
  return (
    <div>
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}

// Layout WITHOUT footer
function LayoutNoFooter() {
  return (
    <div>
      <Header />
      <Outlet />
    </div>
  );
}

// Routes
const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <LayoutWithFooter />,   // Footer included
    children: [
      {
        index: true,
        element: <Body />,
      },
    ],
  },
  {
    path: '/resmenu/:id',
    element: <LayoutNoFooter />,      // No footer
    children: [
      {
        index: true,
        element: <Resmenu />,
      },
    ],
  },
  {
    path: '/cart',
    element: <LayoutNoFooter />,      // No footer
    children: [
      {
        index: true,
        element: <Cart />,
      },
    ],
  },
]);

// Main App component only renders RouterProvider
function App() {
  return <RouterProvider router={appRouter} />;
}

export default App;
