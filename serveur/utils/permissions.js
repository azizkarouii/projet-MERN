// Un ObjectId est un objet : on compare donc les versions texte
const memeId = (id1, id2) => id1.toString() === id2.toString();

// L'utilisateur est-il dans le tableau membres du groupe ?
const estMembre = (groupe, user) => groupe.membres.some((id) => memeId(id, user._id));

// Seuls le créateur du groupe et l'admin peuvent le gérer
const peutGerer = (groupe, user) => user.role === 'admin' || memeId(groupe.createur, user._id);

export { memeId, estMembre, peutGerer };
