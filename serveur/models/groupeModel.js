import mongoose from 'mongoose';

// Entité 3 : le groupe de révision
const groupeSchema = new mongoose.Schema(
  {
    nom: {
      type: String,
      required: [true, 'Le nom du groupe est obligatoire'],
      trim: true
    },
    matiere: {
      type: String,
      required: [true, 'La matière est obligatoire'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'La description est obligatoire'],
      trim: true
    },
    places: {
      type: Number,
      required: [true, 'Le nombre de places est obligatoire'],
      min: [2, 'Un groupe doit avoir au moins 2 places'],
      max: [30, 'Un groupe ne peut pas dépasser 30 places']
    },
    createur: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    // Relation N:N : un groupe a plusieurs membres, un membre a plusieurs groupes
    membres: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
  },
  { timestamps: true }
);

export default mongoose.model('Groupe', groupeSchema);
