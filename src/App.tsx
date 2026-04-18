import { useState } from "react";
import { DataTable } from "./components/DataTable";

type Usuario = {
  id: number;
  nombre: string;
  edad: number;
};

export default function App() {
  const [data, setData] = useState<Usuario[]>([
    { id: 1, nombre: "Ana", edad: 20 },
    { id: 2, nombre: "Luis", edad: 25 },
    { id: 3, nombre: "Marta", edad: 31 },
    { id: 4, nombre: "Carlos", edad: 28 }
  ]);

  const [editando, setEditando] = useState<Usuario | null>(null);

  const [nuevo, setNuevo] = useState({
    nombre: "",
    edad: 0
  });

  const columns = [
    { key: "id", label: "ID" },
    { key: "nombre", label: "Nombre" },
    { key: "edad", label: "Edad" }
  ];

  function editarFila(usuario: Usuario) {
    setEditando(usuario);
  }

  function guardarCambios() {
    if (!editando) return;

    setData(prev =>
      prev.map(u => (u.id === editando.id ? editando : u))
    );

    setEditando(null);
  }

  function eliminar(id: number) {
    setData(prev => prev.filter(u => u.id !== id));
  }

  function agregarUsuario() {
    if (!nuevo.nombre || nuevo.edad <= 0) return;

    const nuevoUsuario: Usuario = {
      id: Date.now(),
      nombre: nuevo.nombre,
      edad: nuevo.edad
    };

    setData(prev => [...prev, nuevoUsuario]);

    setNuevo({ nombre: "", edad: 0 });
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>📊 DataTable genérica con TypeScript</h1>

      <DataTable data={data} columns={columns} onEdit={editarFila} />

      {/* ➕ AÑADIR USUARIO */}
      <h2>➕ Añadir usuario</h2>

      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          value={nuevo.nombre}
          onChange={(e) =>
            setNuevo({ ...nuevo, nombre: e.target.value })
          }
          placeholder="Nombre"
        />

        <input
          type="number"
          value={nuevo.edad}
          onChange={(e) =>
            setNuevo({ ...nuevo, edad: Number(e.target.value) })
          }
          placeholder="Edad"
        />

        <button onClick={agregarUsuario}>Añadir</button>
      </div>

      {/* ✏️ EDITAR */}
      <h2>✏️ Editor</h2>

      {editando ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <input
            value={editando.nombre}
            onChange={(e) =>
              setEditando({ ...editando, nombre: e.target.value })
            }
            placeholder="Nombre"
          />

          <input
            type="number"
            value={editando.edad}
            onChange={(e) =>
              setEditando({
                ...editando,
                edad: Number(e.target.value)
              })
            }
            placeholder="Edad"
          />

          <button onClick={guardarCambios}>💾 Guardar</button>
        </div>
      ) : (
        <p>Selecciona una fila para editar</p>
      )}

      {/* 🗑️ ELIMINAR */}
      <h2>🗑️ Lista de usuarios</h2>

      {data.map(u => (
        <div key={u.id} style={{ marginBottom: "5px" }}>
          {u.nombre} ({u.edad} años)

          <button
            onClick={() => editarFila(u)}
            style={{ marginLeft: "10px" }}
          >
            Editar
          </button>

          <button
            onClick={() => eliminar(u.id)}
            style={{ marginLeft: "10px" }}
          >
            Eliminar
          </button>
        </div>
      ))}
    </div>
  );
}

