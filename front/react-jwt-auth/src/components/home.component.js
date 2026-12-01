import React, { useState, useEffect } from "react";

const API = "http://localhost:8083/api";

export default function Home() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [id, setId] = useState(null);
  const [error, setError] = useState("");

  async function request(path, options) {
    const res = await fetch(API + path, options);
    const data = await res.json();
    if (!res.ok || data.error) {
      throw new Error("Error en la API");
    }
    return data;
  }

  async function load() {
    try {
      const data = await request("/get");
      setItems(Array.isArray(data.heros) ? data.heros : []);
      setError("");
    } catch (e) {
      setError(e.message);
    }
  }

  useEffect(() => { load(); }, []);

  async function save(e) {
    e.preventDefault();
    try {
      await request(id ? "/update/" + id : "/create", {
        method: id ? "PUT" : "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({name, description})
      });
      setName("");
      setDescription("");
      setId(null);
      load();
    } catch (e) {
      setError(e.message);
    }
  }

  async function remove(item) {
    try {
      await request("/remove/" + item._id, {method: "DELETE"});
      load();
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <div className="container mt-4">
      <h2>CRUD - Heroes</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={save}>
        <input className="form-control mb-2"
          placeholder="Nombre" required value={name}
          onChange={e => setName(e.target.value)} />
        <input className="form-control mb-2"
          placeholder="Descripcion" required value={description}
          onChange={e => setDescription(e.target.value)} />
        <button className="btn btn-primary">
          {id ? "Actualizar" : "Registrar"}
        </button>
      </form>
      <hr />
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Descripcion</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => (
            <tr key={item._id}>
              <td>{item.name}</td>
              <td>{item.description}</td>
              <td>
                <button className="btn btn-warning mr-2"
                  onClick={() => {
                    setId(item._id);
                    setName(item.name);
                    setDescription(item.description);
                  }}>Editar</button>
                <button className="btn btn-danger"
                  onClick={() => remove(item)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
