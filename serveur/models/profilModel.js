import mongoose from 'mongoose';

// Entité 2 : le profil, relation 1:1 avec User (unique: true = un seul profil par compte)
const profilSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true
    },
    filiere: {
      type: String,
      required: [true, 'La filière est obligatoire'],
      trim: true
    },
    niveau: {
      type: Number,
      required: [true, "L'année d'étude est obligatoire"],
      min: [1, "L'année d'étude doit être entre 1 et 5"],
      max: [5, "L'année d'étude doit être entre 1 et 5"]
    },
    matieresFortes: [{ type: String, trim: true }],
    bio: {
      type: String,
      maxlength: [200, 'La bio ne peut pas dépasser 200 caractères']
    }
  },
  { timestamps: true }
);

export default mongoose.model('Profil', profilSchema);
