import { StrictMode } from "react";
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import "./index.css";
import PageRegister from "./Latihan/pages/PageRegister.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <StrictMode>
     <PageRegister />
  </StrictMode>

);