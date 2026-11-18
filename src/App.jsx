import {BrowserRouter, Routes, Route} from 'react-router-dom';
import './App.css';
import { useState } from 'react'
import Chat from './Paginas/Chat/Chat.jsx';

function App() {
    return (
        <BrowserRouter>

        <div>
            <Chat />
        </div>

        </BrowserRouter>
    );
}

export default App;