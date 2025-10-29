import mongoose, { Document, Schema, Model } from 'mongoose';


// 1️⃣ Define the interface for Note
export interface INote extends Document {
  user: mongoose.Types.ObjectId; // Reference to User model
  title: string;
  content?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// 2️⃣ Create the schema
const noteSchema: Schema<INote> = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    content: { type: String },
  },
  { timestamps: true }
);

// 3️⃣ Create and export the model (handles hot-reload issue)
export const Note: Model<INote> =
  mongoose.models.Note || mongoose.model<INote>('Note', noteSchema);

export default Note;
