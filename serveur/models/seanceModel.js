import mongoose from 'mongoose';

// Entité 4 : une séance appartient à un groupe (relation 1:N)
const seanceSchema = new mongoose.Schema(
  {
    groupe: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Groupe',
      required: true
    },
    chapitre: {
      type: String,
      required: [true, 'Le chapitre est obligatoire'],
      trim: true
    },
    date: {
      type: Date,
      required: [true, 'La date est obligatoire']
    },
    salle: {
      type: String,
      required: [true, 'La salle est obligatoire'],
      trim: true
    }
  },
  { timestamps: true }
);

export default mongoose.model('Seance', seanceSchema);
