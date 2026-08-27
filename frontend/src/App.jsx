import { useState } from "react";
import "./App.css";

function App() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [fichas, setFichas] = useState([]);
    const [mensaje, setMensaje] = useState("");

    const login = async (e) => {
        e.preventDefault();
        setMensaje("Iniciando sesión...");

        try {
            const res = await fetch("http://localhost:3000/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            const data = await res.json();

            if (!res.ok) {
                setMensaje(data.message || "Credenciales incorrectas");
                return;
            }

            localStorage.setItem("token", data.token);
            setToken(data.token);
            setMensaje("Inicio de sesión exitoso");

            obtenerFichas(data.token);
        } catch (error) {
            console.error(error);
            setMensaje("No se pudo conectar con el servidor");
        }
    };

    const obtenerFichas = async (jwt = token) => {
        try {
            const res = await fetch("http://localhost:3000/api/fichas", {
                headers: {
                    Authorization: `Bearer ${jwt}`
                }
            });

            const data = await res.json();

            if (!res.ok) {
                setMensaje(data.message || "No se pudieron obtener las fichas");
                return;
            }

            setFichas(data.fichas);
        } catch (error) {
            console.error(error);
            setMensaje("Error al consultar las fichas");
        }
    };

    const cerrarSesion = () => {
        localStorage.removeItem("token");
        setToken(null);
        setFichas([]);
        setEmail("");
        setPassword("");
        setMensaje("");
    };

    if (!token) {
        return (
            <div className="app">
                <div className="login">
                    <h1>DataPulse</h1>
                    <p>Plataforma de análisis de datos</p>

                    <form onSubmit={login}>
                        <input
                            type="email"
                            placeholder="Correo electrónico"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <input
                            type="password"
                            placeholder="Contraseña"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <button type="submit">
                            Iniciar sesión
                        </button>
                    </form>

                    {mensaje && <span>{mensaje}</span>}
                </div>
            </div>
        );
    }

    return (
        <div className="dashboard">
            <header>
                <div>
                    <h1>DataPulse</h1>
                    <p>Panel de fichas</p>
                </div>

                <button onClick={cerrarSesion}>
                    Cerrar sesión
                </button>
            </header>

            <main>
                <h2>Fichas disponibles</h2>

                {fichas.length === 0 ? (
                    <div className="empty">
                        <p>No hay fichas disponibles.</p>
                        <button onClick={() => obtenerFichas()}>
                            Cargar fichas
                        </button>
                    </div>
                ) : (
                    <div className="fichas">
                        {fichas.map((ficha) => (
                            <div className="ficha" key={ficha.id}>
                                <h3>{ficha.nombre}</h3>

                                <span>
                                    {ficha.estado}
                                </span>

                                <p>{ficha.descripcion}</p>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

export default App;