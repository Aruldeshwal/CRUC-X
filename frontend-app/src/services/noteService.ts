import axios from 'axios';
import type { Note, NoteFormValues } from '../types/note';

const API_BASE_URL = 'http://localhost:5000/api/notes';

// Utility to get the token and set up headers
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  if (!token) {
    throw new Error('No token found. User is not authenticated.');
  }
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const noteService = {
  // Read All: Fetch all notes for the authenticated user
  getNotes: async (): Promise<Note[]> => {
    const response = await axios.get<Note[]>(API_BASE_URL, getAuthHeaders());
    return response.data;
  },

  // Create: Post a new note
  createNote: async (data: NoteFormValues): Promise<Note> => {
    const response = await axios.post<Note>(API_BASE_URL, data, getAuthHeaders());
    return response.data;
  },

  // Update: Modify an existing note
  updateNote: async (id: string, data: NoteFormValues): Promise<Note> => {
    const response = await axios.put<Note>(`${API_BASE_URL}/${id}`, data, getAuthHeaders());
    return response.data;
  },

  // Delete: Remove a note
  deleteNote: async (id: string): Promise<{ message: string }> => {
    const response = await axios.delete<{ message: string }>(`${API_BASE_URL}/${id}`, getAuthHeaders());
    return response.data;
  },
};