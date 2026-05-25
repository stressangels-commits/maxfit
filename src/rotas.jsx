import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

import Login from './pages/Login/login';
import Cadastro from './pages/Cadastro/Cadastro';

import ClienteHeader from './pages/cliente/Header';
import Home from './pages/cliente/Home';
import Loja from './pages/cliente/Loja';
import Planos from './pages/cliente/Planos';
import Inscricao from './pages/cliente/Inscricao';

import AdminSidebar from './pages/admin/Sidebar';
import Dashboard from './pages/admin/Dashboard';
import AdminProdutos from './pages/admin/Produtos';
import ProdutoApi from './pages/Produto/produto_api';
import AdminUsuarios from './pages/admin/Usuarios';
import AdminCategorias from './pages/admin/Categorias';
import AdminInscricoes from './pages/admin/Inscricoes';
import HomeApi from './pages/Home/homeapi';
import PersonalHome from './pages/personal/PersonalHome';

function PrivateRoute({ adminOnly = false, personalOnly = false }) {
  const { user, isAdmin, isPersonal } = useAuth();
  if (!user) return <Navigate to="/" replace />;
  if (adminOnly && !isAdmin) return <Navigate to="/home" replace />;
  if (personalOnly && !isPersonal) return <Navigate to="/home" replace />;
  return <Outlet />;
}

function ClienteLayout() {
  return (
    <>
      <ClienteHeader />
      <main style={{ minHeight: 'calc(100vh - 64px)' }}>
        <Outlet />
      </main>
    </>
  );
}

function AdminLayout() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <AdminSidebar />
      <main style={{ flex: 1, background: 'var(--bg0)', overflow: 'auto' }}>
        <Outlet />
      </main>
    </div>
  );
}

export default function RoutesApp() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />

        {/* Rotas do cliente */}
        <Route element={<PrivateRoute />}>
          <Route element={<ClienteLayout />}>
            <Route path="/home" element={<Home />} />
            <Route path="/loja" element={<Loja />} />
            <Route path="/planos" element={<Planos />} />
            <Route path="/inscricao" element={<Inscricao />} />
          </Route>
        </Route>

        {/* Rotas do personal */}
        <Route element={<PrivateRoute personalOnly />}>
          <Route path="/personal" element={<PersonalHome />} />
        </Route>

        {/* Rotas do admin */}
        <Route element={<PrivateRoute adminOnly />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<Dashboard />} />
            <Route path="/admin/produtos" element={<AdminProdutos />} />
            <Route path="/admin/produto-api" element={<ProdutoApi />} />
            <Route path="/admin/usuarios" element={<AdminUsuarios />} />
            <Route path="/admin/categorias" element={<AdminCategorias />} />
            <Route path="/admin/inscricoes" element={<AdminInscricoes />} />
            <Route path="/admin/homeapi" element={<HomeApi />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
