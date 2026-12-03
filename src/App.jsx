import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import SesionProvider from "./contexto/SesionProvider.jsx";
import Header from "./Componentes/Header/Header.jsx";
import RutaProtegida from "./Componentes/RutaProtegida/RutaProtegida.jsx";
import Home from "./Paginas/Home/Home.jsx";
import Informacion from "./Paginas/Informacion/Informacion.jsx";
import Lugares from "./Paginas/Lugares/Lugares.jsx";
import NuevoLugar from "./Paginas/Lugares/NuevoLugar.jsx";
import Encuesta from "./Paginas/Encuesta/Encuesta.jsx";
import NuevaEncuesta from "./Paginas/Encuesta/NuevaEncuesta.jsx";
import Chat from "./Paginas/Chat/Chat.jsx";
import Boletos from "./Paginas/Boletos/Boletos.jsx";
import Iniciosesion from "./Paginas/Iniciosesion/Iniciosesion.jsx";
import Registro from "./Paginas/Registro/Registro.jsx";
import NoEncontrada from "./Paginas/NoEncontrada/NoEncontrada.jsx";

function App() {
    return (
        <BrowserRouter>
            <SesionProvider>
                <Header />

                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/informacion" element={<Informacion />} />
                    <Route path="/lugares" element={<Lugares />} />
                    <Route path="/encuesta" element={<Encuesta />} />
                    <Route path="/chat" element={<Chat />} />
                    <Route path="/boletos" element={<Boletos />} />
                    <Route path="/iniciosesion" element={<Iniciosesion />} />
                    <Route path="/registro" element={<Registro />} />

                    {/* Solo el comité puede subir lugares y encuestas */}
                    <Route
                        path="/lugares/nuevo"
                        element={
                            <RutaProtegida soloAdmin>
                                <NuevoLugar />
                            </RutaProtegida>
                        }
                    />
                    <Route
                        path="/encuesta/nueva"
                        element={
                            <RutaProtegida soloAdmin>
                                <NuevaEncuesta />
                            </RutaProtegida>
                        }
                    />

                    {/* Cualquier otra dirección */}
                    <Route path="*" element={<NoEncontrada />} />
                </Routes>

                <footer className="pie">GraduaCedi · Graduación CEDI</footer>
            </SesionProvider>
        </BrowserRouter>
    );
}

export default App;
