import { useState } from "react";
import { DataTable } from "./components/DataTable";

type Usuario = {
  id: number;
  nombre: string;
  edad: number;
};

export default function App() {
  const datosIniciales: Usuario[] = [
    { id: 1, nombre: "Ana", edad: 20 },
    { id: 2, nombre: "Luis", edad: 25 }
  ];

  const [usuarios, setUsuarios] = useState<Usuario[]>(datosIniciales);
  const [editando, setEditando] = useState<Usuario | null>(null);

  const columns = [
    { key: "id", label: "ID" },
    { key: "nombre", label: "Nombre" },
    { key: "edad", label: "Edad" }
  ];

  function editarFila(usuario: Usuario) {
    setEditando(usuario);
  }

  function actualizarCampo<K extends keyof Usuario>(
    campo: K,
    valor: Usuario[K]
  ) {
    if (!editando) return;

    setEditando({
      ...editando,
      [campo]: valor
    });
  }

  function guardarCambios() {
    if (!editando) return;

    setUsuarios((prev) =>
      prev.map((u) =>
        u.id === editando.id ? editando : u
      )
    );

    setEditando(null);
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Tabla genérica con TypeScript</h1>

      <DataTable
        data={usuarios}
        columns={columns}
        onEdit={editarFila}
      />

      <h2>Editor</h2>

      {editando ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <h3>Editando usuario</h3>

          <input
            value={editando.nombre}
            onChange={(e) =>
              actualizarCampo("nombre", e.target.value)
            }
            placeholder="Nombre"
          />

          <input
            type="number"
            value={editando.edad}
            onChange={(e) =>
              actualizarCampo("edad", Number(e.target.value))
            }
            placeholder="Edad"
          />

          <button onClick={guardarCambios}>
            Guardar cambios
          </button>
        </div>
      ) : (
        <p>Ningún usuario seleccionado</p>
      )}
    </div>
  );
}

