import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { IncidentsPage } from "./pages/IncidentsPage";
import { AppRoutes } from './AppRoutes';
import { BrowserRouter } from 'react-router-dom';


function App() {
  const [count, setCount] = useState(0)
   return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
export default App
