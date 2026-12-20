import 'dotenv/config'; // En premier : charge .env avant tout le reste
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import userRoutes from './routes/userRoutes.js';
import profilRoutes from './routes/profilRoutes.js';
import groupeRoutes from './routes/groupeRoutes.js';
import seanceRoutes from './routes/seanceRoutes.js';
import avisRoutes from './routes/avisRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

// CORS : seules ces adresses de front peuvent appeler l'API depuis un navigateur
const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:5173')
  .split(',')
  .map((origine) => origine.trim());

app.use(cors({ origin: allowedOrigins }));

// Transforme le corps JSON des requêtes en objet req.body
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: "Bienvenue sur l'API PolyEntraide" });
});

// Permet de vérifier que l'API est en ligne (utile après le déploiement)
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/users', userRoutes);
app.use('/api/profils', profilRoutes);
app.use('/api/groupes', groupeRoutes);
app.use('/api/seances', seanceRoutes);
app.use('/api/avis', avisRoutes);

// Aucune route ci-dessus ne correspond
app.use((req, res) => {
  res.status(404).json({ message: 'Route introuvable' });
});

(async () => {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET est manquant dans le fichier .env');
    }
    await connectDB(process.env.MONGODB_URI);
    app.listen(PORT, () => {
      console.log(`Serveur en écoute sur http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Erreur de démarrage du serveur :', err.message);
    process.exit(1);
  }
})();
