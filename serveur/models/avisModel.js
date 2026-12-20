import mongoose from 'mongoose';

// Entité 5 : l'avis d'un membre sur un groupe
const avisSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    groupe: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Groupe',
      required: true
    },
    note: {
      type: Number,
      required: [true, 'La note est obligatoire'],
      min: [1, 'La note minimale est 1'],
      max: [5, 'La note maximale est 5']
    },
    commentaire: {
      type: String,
      required: [true, 'Le commentaire est obligatoire'],
      trim: true,
      maxlength: [300, 'Le commentaire ne peut pas dépasser 300 caractères']
    }
  },
  { timestamps: true }
);

export default mongoose.model('Avis', avisSchema);
