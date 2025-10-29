// Define the shape of a Note object from the backend
export interface Note {
  _id: string;
  user: string; // The user ID reference
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

// Define the shape of the data required to create/update a Note
export interface NoteFormValues {
  title: string;
  content: string;
}