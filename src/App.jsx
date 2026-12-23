import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deletePost, searchPost, loadPosts, createPost } from './postsSlice.js';

export default function App() {
  const dispatch = useDispatch();
  const { items: posts, search, error } = useSelector((state) => state.posts);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    dispatch(loadPosts());
  }, [dispatch]);

  const delPost = (id) => dispatch(deletePost(id));

  async function sendPost(e) {
    e.preventDefault();
    const resultado = await dispatch(createPost({ name, description }));
    if (createPost.fulfilled.match(resultado)) {
      setName('');
      setDescription('');
    }
  }

  const filteredList = posts.filter((p) =>
    p.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <main>
      <h1>Posts</h1>

      <input
        type="search"
        aria-label="Buscar por nombre"
        placeholder="Buscar por nombre"
        value={search}
        onChange={(e) => dispatch(searchPost(e.target.value))}
      />

      {error && <p role="alert">{error}</p>}

      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Nombre</th>
            <th>Descripcion</th>
            <th>Borrar</th>
          </tr>
        </thead>
        <tbody>
          {filteredList.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.description}</td>
              <td>
                <button onClick={() => delPost(p.id)}>Borrar</button>
              </td>
            </tr>
          ))}
          {filteredList.length === 0 && (
            <tr>
              <td colSpan="4">No existen resultados</td>
            </tr>
          )}
        </tbody>
      </table>

      <form onSubmit={sendPost}>
        <label>
          Nombre
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </label>
        <label>
          Descripción
          <input value={description} onChange={(e) => setDescription(e.target.value)} />
        </label>
        <button type="submit">Enviar Post</button>
      </form>
    </main>
  );
}
