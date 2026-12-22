import { configureStore } from '@reduxjs/toolkit';
import posts from './postsSlice.js';

export const store = configureStore({ reducer: { posts } });
