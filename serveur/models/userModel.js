import mongoose from 'mongoose';

// Entité 1 : le compte (identité + rôle)
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Le nom est obligatoire'],
      trim: true
    },
    email: {
      type: String,
      required: [true, "L'email est obligatoire"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Format d'email invalide"]
    },
    // Contient le hash bcrypt, jamais le mot de passe en clair
    password: {
      type: String,
      required: [true, 'Le mot de passe est obligatoire']
    },
    role: {
      type: String,
      enum: { values: ['membre', 'admin'], message: "{VALUE} n'est pas un rôle autorisé" },
      default: 'membre'
    }
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);
