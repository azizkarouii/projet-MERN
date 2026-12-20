// Remplit une base vide avec un admin et des données de démonstration : npm run seed
import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import connectDB from './config/db.js';
import User from './models/userModel.js';
import Profil from './models/profilModel.js';
import Groupe from './models/groupeModel.js';
import Seance from './models/seanceModel.js';
import Avis from './models/avisModel.js';

// Date dans n jours, à l'heure donnée
const dansJours = (n, heure) => {
  const date = new Date();
  date.setDate(date.getDate() + n);
  date.setHours(heure, 0, 0, 0);
  return date;
};

(async () => {
  try {
    const { MONGODB_URI, ADMIN_EMAIL, SEED_PASSWORD } = process.env;
    if (!ADMIN_EMAIL || !SEED_PASSWORD) {
      throw new Error('ADMIN_EMAIL et SEED_PASSWORD sont requis dans le fichier .env');
    }
    await connectDB(MONGODB_URI);

    // Sécurité : on ne touche jamais à une base déjà utilisée
    if (await User.findOne()) {
      throw new Error("La base contient déjà des utilisateurs, rien n'a été modifié");
    }

    const password = await bcrypt.hash(SEED_PASSWORD, 10);

    await User.create({ name: 'Admin PolyEntraide', email: ADMIN_EMAIL, password, role: 'admin' });
    const aya = await User.create({ name: 'Aya Trabelsi', email: 'aya@polyentraide.tn', password });
    const sami = await User.create({ name: 'Sami Gharbi', email: 'sami@polyentraide.tn', password });
    const ines = await User.create({ name: 'Ines Mansour', email: 'ines@polyentraide.tn', password });

    await Profil.create({
      user: aya._id, filiere: 'Génie logiciel', niveau: 5,
      matieresFortes: ['Bases de données', 'Développement web'],
      bio: 'Disponible le mardi et le jeudi après-midi.'
    });
    await Profil.create({
      user: sami._id, filiere: 'Réseaux et télécoms', niveau: 4,
      matieresFortes: ['Réseaux'],
      bio: 'Je peux aider en routage et en sous-réseaux.'
    });

    const mongo = await Groupe.create({
      nom: 'Révision MongoDB', matiere: 'Bases de données', places: 5,
      description: 'On reprend les schémas, les relations et populate avec des exercices.',
      createur: aya._id, membres: [aya._id, sami._id, ines._id]
    });
    const reseaux = await Groupe.create({
      nom: 'Sous-réseaux pas à pas', matiere: 'Réseaux', places: 4,
      description: 'Calcul de masques et découpage en sous-réseaux, avec corrections.',
      createur: sami._id, membres: [sami._id, aya._id]
    });
    await Groupe.create({
      nom: 'React pour débuter', matiere: 'Développement web', places: 2,
      description: 'Composants, useState et useEffect à partir de petits projets.',
      createur: ines._id, membres: [ines._id, sami._id]
    });

    await Seance.create({ groupe: mongo._id, chapitre: 'Les relations', date: dansJours(3, 14), salle: 'B12' });
    await Seance.create({ groupe: mongo._id, chapitre: 'populate en pratique', date: dansJours(10, 14), salle: 'B12' });
    await Seance.create({ groupe: reseaux._id, chapitre: 'Masques et CIDR', date: dansJours(5, 10), salle: 'Labo 3' });

    await Avis.create({ groupe: mongo._id, user: sami._id, note: 5, commentaire: 'Explications très claires.' });
    await Avis.create({ groupe: reseaux._id, user: aya._id, note: 4, commentaire: "Très utile, beaucoup d'exercices." });

    console.log(`Données créées. Admin : ${ADMIN_EMAIL}`);
  } catch (err) {
    console.error('Seed interrompu :', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
})();
