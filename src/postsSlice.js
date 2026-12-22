import { createAsyncThunk, createSlice, isPending, isRejected } from '@reduxjs/toolkit';

const API = '/api/posts';

async function request(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) throw new Error(`Error ${res.status}`);
  return res.status === 204 ? null : res.json();
}

// Cargar posts
export const loadPosts = createAsyncThunk('posts/load', () => request(API));

//Crear posts
export const createPost = createAsyncThunk('posts/create', (post) =>
  request(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({name: post.name, description:post.description}),
  })
);

// Eliminar posts
export const deletePost = createAsyncThunk('posts/delete', async (id) => {
  await request(`${API}/${id}`, { method: 'DELETE' });
  return id;
});

const postsSlice = createSlice({
  name: 'posts',
  initialState: { items: [], search: '', error: '' },
  reducers: {
    searchPost: (state, action) => {
      state.search = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadPosts.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => p.id !== action.payload);
      })
      .addMatcher(isPending(loadPosts, createPost, deletePost), (state) => {
        state.error = '';
      })
      .addMatcher(isRejected(loadPosts, createPost, deletePost), (state, action) => {
        state.error = `No se pudo completar la operación (${action.error.message}).`;
      });
  },
});

export const { searchPost } = postsSlice.actions;
export default postsSlice.reducer;
