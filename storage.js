import { STORAGE_KEY } from './config.js';
// Persistencia local. Para pasar a Firebase solo hay que reemplazar estas dos funciones.
export const cargar = () => { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch (e) { return []; } };
export const guardarTodo = lista => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(lista)); return true; } catch (e) { return false; } };
