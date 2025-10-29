import express, { Request, Response } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import Note, { INote } from '../models/Note';

const router = express.Router();

// ✅ Get all notes for a user
router.get('/', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    
    const notes = await Note.find({ user: req.user });
    res.json(notes);
  } catch (err) {
    console.error('Error fetching notes:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// ✅ Create a new note
router.post('/', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  const body = req.body || {};
  const { title, content } = body;
  
  // Imminent Check: If either title or content is missing/empty, return 400 immediately.
  if (!title || !content) {
    res.status(400).json({ message: 'Title and content are required, Sir.' });
    return;
  }

  try {
    const note = new Note({
      user: req.user,
      title,
      content,
    });

    await note.save();
    // Use status 201 for resource creation
    res.status(201).json(note); 
  } catch (err) {
    console.error('Error creating note:', err);
    res.status(500).json({ message: 'Server error occurred during note creation.' });
  }
});

// ✅ Update a note (REVISED for atomic efficiency)
router.put('/:id', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  const body = req.body || {};
  const { title, content } = body;

  // Imminent Check: Check for required data
  if (!title || !content) {
    res.status(400).json({ message: 'Title and content are required for update.' });
    return;
  }
  
  try {

    const note = await Note.findOneAndUpdate(
      // 1. Query: Find by ID AND User (Atomic Ownership Check)
      { _id: req.params.id, user: req.user },
      // 2. Update: Apply new data
      { title, content },
      // 3. Options: Return the *newly updated* document
      { new: true } 
    );

    if (!note) {
      // If no note is found, it means either the ID was wrong OR the user didn't own it.
      res.status(404).json({ message: 'Note not found or unauthorized to modify.' });
      return;
    }

    res.json(note);
  } catch (err) {
    console.error('Error updating note:', err);
    res.status(500).json({ message: 'Server error occurred during note update.' });
  }
});

// ✅ Delete a note
router.delete('/:id', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  // We use Note.deleteOne to atomize the ownership check and the deletion.
  try {
    const result = await Note.deleteOne({
      _id: req.params.id, // Target the specific note ID from the URL
      user: req.user,     // Ensure the note belongs to the authenticated user (ownership check)
    });

    if (result.deletedCount === 0) {
      // If deletedCount is 0, the note was either not found (bad ID) 
      // or did not belong to the user (unauthorized attempt).
      // We return a generic 404/401 to prevent information leakage.
      res.status(404).json({ message: 'Resource not found or unauthorized.' });
      return;
    }

    res.json({ message: 'Note removed successfully!' });
  } catch (err) {
    // This catch block will now cleanly handle any Mongoose casting errors (e.g., bad ID format)
    console.error('Error deleting note:', err);
    res.status(500).json({ message: 'Server error occurred during deletion.' });
  }
});

export default router;
