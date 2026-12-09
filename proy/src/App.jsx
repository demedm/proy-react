import "./App.css";
import Layout from "./componentes/Layout/Layout";
import ItemProductoListContainer from "./componentes/Card/ItemListContainer/Productos/ItemListContainer";
import FormmularioContainer from "./componentes/FormularioContainer/FormularioContainer";
import { Routes, Route } from "react-router-dom";
import ItemEquipoListContainer from "./componentes/Card/ItemListContainer/Equipo/ItemListContainer";
import Cart from "./componentes/Cart/Cart";
import Gestion from "./componentes/Gestion/Gestion";
import ItemDetalle from "./componentes/ItemDetalle/ItemDetalle";
import Login from "./componentes/Login/Login";
import Registro from "./componentes/Registro/Registro";
import ProtectedRoute from "./componentes/ProtectedRoute/ProtectedRoute";
import AccesoDenegado from "./componentes/AccesoDenegado/AccesoDenegado";
import Perfil from "./componentes/Perfil/Perfil";
import Inicio from "./componentes/Inicio/Inicio";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          path='/'
          element={<Inicio />}
        />
        <Route
          path='/productos'
          element={<ItemProductoListContainer />}
        />
        <Route
          path='/nosotros'
          element={<ItemEquipoListContainer />}
        />
        <Route
          path='/productos/nuevo'
          element={<FormmularioContainer />}
        />
        <Route
          path='/productos/:id'
          element={<ItemDetalle />}
        />
        <Route
          path='/carrito'
          element={<Cart />}
        />
        <Route
          path='/gestion'
          element={
            <ProtectedRoute rolesPermitidos={["admin"]}>
              <Gestion />
            </ProtectedRoute>
          }
        />
        <Route
          path='/login'
          element={<Login />}
        />
        <Route
          path='/registro'
          element={<Registro />}
        />
        <Route
          path="/perfil"
          element={
            <ProtectedRoute>
              <Perfil />
            </ProtectedRoute>
          }
        />
        <Route
          path='/acceso-denegado'
          element={<AccesoDenegado />}
        />
        <Route
          path="*"
          element={<h1>Página no encontrada</h1>}
        />
      </Route>
    </Routes>

  )
}

export default App;