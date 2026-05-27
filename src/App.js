import React, { useState } from "react";
import "./App.css";

const CATEGORIAS = ["Comida", "Transporte", "Ocio", "Salud", "Ropa", "Otros"];

const COLORES = {
  Comida: "#6abf7b",
  Transporte: "#5aafcf",
  Ocio: "#af8adf",
  Salud: "#7acfaf",
  Ropa: "#dfaf5a",
  Otros: "#7a9a8a",
};

function App() {
  const [gastos, setGastos] = useState([]);
  const [descripcion, setDescripcion] = useState("");
  const [importe, setImporte] = useState("");
  const [categoria, setCategoria] = useState("Comida");
  const [error, setError] = useState("");

  const agregarGasto = () => {
    if (descripcion.trim() === "" || importe === "") {
      setError("Rellena todos los campos.");
      return;
    }
    if (isNaN(importe) || Number(importe) <= 0) {
      setError("El importe debe ser un número positivo.");
      return;
    }
    setError("");
    const nuevo = {
      id: Date.now(),
      descripcion: descripcion.trim(),
      importe: parseFloat(importe),
      categoria,
    };
    setGastos([...gastos, nuevo]);
    setDescripcion("");
    setImporte("");
  };

  const borrarGasto = (id) => {
    setGastos(gastos.filter((g) => g.id !== id));
  };

  const total = gastos.reduce((acc, g) => acc + g.importe, 0);

  const porCategoria = CATEGORIAS.map((cat) => {
    const suma = gastos
      .filter((g) => g.categoria === cat)
      .reduce((acc, g) => acc + g.importe, 0);
    return { cat, suma };
  }).filter((c) => c.suma > 0);

  return (
    <div className="container">
      <h1>Gastos Dashboard</h1>

      <div className="top">
        <div className="total-card">
          <p>Total gastado</p>
          <h2>{total.toFixed(2)} €</h2>
        </div>

        <div className="barras">
          {porCategoria.map(({ cat, suma }) => (
            <div key={cat} className="barra-row">
              <span className="barra-label">{cat}</span>
              <div className="barra-bg">
                <div
                  className="barra-fill"
                  style={{
                    width: `${(suma / total) * 100}%`,
                    background: COLORES[cat],
                  }}
                />
              </div>
              <span className="barra-importe">{suma.toFixed(2)} €</span>
            </div>
          ))}
          {porCategoria.length === 0 && (
            <p className="vacio">Añade gastos para ver el desglose.</p>
          )}
        </div>
      </div>

      <div className="formulario">
        <input
          type="text"
          placeholder="Descripción"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
        />
        <input
          type="number"
          placeholder="Importe (€)"
          value={importe}
          onChange={(e) => setImporte(e.target.value)}
        />
        <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
          {CATEGORIAS.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <button onClick={agregarGasto}>Añadir</button>
      </div>

      {error && <p className="error">{error}</p>}

      <ul className="lista">
        {gastos.length === 0 && (
          <p className="vacio">No hay gastos todavía.</p>
        )}
        {[...gastos].reverse().map((g) => (
          <li key={g.id}>
            <div className="gasto-info">
              <span className="punto" style={{ background: COLORES[g.categoria] }} />
              <div>
                <p className="gasto-desc">{g.descripcion}</p>
                <p className="gasto-cat">{g.categoria}</p>
              </div>
            </div>
            <div className="gasto-derecha">
              <span className="gasto-importe">{g.importe.toFixed(2)} €</span>
              <button className="borrar" onClick={() => borrarGasto(g.id)}>✕</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;