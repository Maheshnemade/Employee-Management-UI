import './App.css';

import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from 'react-router-dom';

import ListEmpComponent from './components/ListEmpComponent';
import HeaderComponent from './components/HeaderComponent';
import FooterComponent from './components/FooterComponent';
import EmployeeComponent from './components/EmployeeComponent';

import LoginComponent from './components/LoginComponent';
import RegisterComponent from './components/RegisterComponent';
import ProtectedRoute from './components/ProtectedRoute';

function App() {

    return (

        <BrowserRouter>

            <HeaderComponent />

            <Routes>

                {/* Public routes */}

                <Route
                    path="/login"
                    element={<LoginComponent />}
                />

                <Route
                    path="/register"
                    element={<RegisterComponent />}
                />

                {/* Protected routes */}

                <Route element={<ProtectedRoute />}>

                    <Route
                        path="/"
                        element={
                            <Navigate to="/employees/all" replace />
                        }
                    />

                    <Route
                        path="/employees/all"
                        element={<ListEmpComponent />}
                    />

                    <Route
                        path="/employees/create"
                        element={<EmployeeComponent />}
                    />

                    <Route
                        path="/employees/update/:id"
                        element={<EmployeeComponent />}
                    />

                </Route>

                {/* Unknown routes */}

                <Route
                    path="*"
                    element={<Navigate to="/login" replace />}
                />

            </Routes>

            <FooterComponent />

        </BrowserRouter>

    );
}

export default App;