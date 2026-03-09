import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CarrinhoProvider } from './context/CarrinhoContext';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import Loja from './pages/Loja';
import Taro from './pages/Taro';
import Runas from './pages/Runas';
import Astrologia from './pages/Astrologia';
import Numerologia from './pages/Numerologia';
import Cabala from './pages/Cabala';
import Umbanda from './pages/Umbanda';
import Goetia from './pages/Goetia';
import TeoriaCores from './pages/TeoriaCores';
import Grimorio from './pages/Grimorio';
import Sobre from './pages/Sobre';
import Contato from './pages/Contato';
import Perfil from './pages/Perfil';
import Favoritos from './pages/Favoritos';
import Checkout from './pages/Checkout';
import './styles/global.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <CarrinhoProvider>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/loja" element={<Loja />} />
              <Route path="/taro" element={<Taro />} />
              <Route path="/runas" element={<Runas />} />
              <Route path="/astrologia" element={<Astrologia />} />
              <Route path="/numerologia" element={<Numerologia />} />
              <Route path="/cabala" element={<Cabala />} />
              <Route path="/umbanda" element={<Umbanda />} />
              <Route path="/goetia" element={<Goetia />} />
              <Route path="/cores" element={<TeoriaCores />} />
              <Route path="/grimorio" element={<Grimorio />} />
              <Route path="/sobre" element={<Sobre />} />
              <Route path="/contato" element={<Contato />} />
              <Route path="/perfil" element={<Perfil />} />
              <Route path="/favoritos" element={<Favoritos />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
          </Layout>
        </CarrinhoProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
