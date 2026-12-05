import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./Login";
import MainApp from "./mainApp";

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={
                        isAuthenticated
                            ? <Navigate to="/app" replace />
                            : <Login onLoginSuccess={() => setIsAuthenticated(true)} />
                    }
                />
                
                <Route
                    path="/app"
                    element={
                        isAuthenticated
                            ? <MainApp
                                onLogout={() => setIsAuthenticated(false)}
                              />
                            : <Navigate to="/" replace />
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;