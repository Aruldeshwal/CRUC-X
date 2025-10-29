import mongoose, { Document, Schema, Model } from 'mongoose';
import bcrypt from 'bcryptjs';
// 1️⃣ Define the TypeScript interface for User fields
export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// 2️⃣ Create the schema
const userSchema: Schema<IUser> = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  },
  { timestamps: true }
);
userSchema.pre<IUser>('save', async function (next) {
  // Only run this function if password was actually modified (or is new)
  if (!this.isModified('password')) return next();

  try {
    // Hash the password with a salt (e.g., 10 rounds)
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    // Handle the error (important for robust code)
    next(err as Error); 
  }
});

// 3️⃣ Create and export the model safely (for hot reloads)
export const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>('User', userSchema);

export default User;
