import Navbar from './components/Navbar.jsx';
import { Outlet } from 'react-router-dom';

export default function App() {
  return (
    <>
      <h1>🎬 Кинотека</h1>
      <Navbar />
      <Outlet />
    </>
  );
}
