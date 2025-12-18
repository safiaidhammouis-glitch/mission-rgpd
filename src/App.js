import React, { useState, useEffect } from 'react';

// Données des scénarios
const scenarios = [
  // CHAPITRE 1 : Les bases du RGPD
  {
    id: 1,
    chapter: 1,
    chapterTitle: "Les fondamentaux du RGPD",
    title: "Premier jour au cabinet",
    situation: "C'est votre premier jour au cabinet du Dr. Martin. En arrivant, vous découvrez un post-it sur l'écran avec écrit : 'Mot de passe PC : Martin2024'. Que faites-vous ?",
    image: "🏥",
    choices: [
      { id: 'a', text: "Je garde le post-it, c'est pratique pour ne pas oublier", correct: false },
      { id: 'b', text: "Je retire le post-it et je demande à changer le mot de passe", correct: true },
      { id: 'c', text: "Je prends le post-it en photo au cas où", correct: false }
    ],
    explanation: "Les mots de passe doivent rester confidentiels et ne jamais être affichés visiblement. C'est un principe de base de la sécurité des données (article 32 du RGPD). Un mot de passe visible peut permettre à n'importe qui d'accéder aux données de santé des patients.",
    tip: "💡 Un bon mot de passe contient au moins 12 caractères, avec majuscules, minuscules, chiffres et caractères spéciaux."
  },
  {
    id: 2,
    chapter: 1,
    chapterTitle: "Les fondamentaux du RGPD",
    title: "Le registre des traitements",
    situation: "Le Dr. Martin vous demande de créer un fichier Excel pour suivre les patients diabétiques du cabinet. Avant de commencer, que devez-vous vérifier ?",
    image: "📋",
    choices: [
      { id: 'a', text: "Rien de particulier, le médecin m'a demandé donc je le fais", correct: false },
      { id: 'b', text: "Que ce traitement est inscrit dans le registre des activités de traitement du cabinet", correct: true },
      { id: 'c', text: "Que j'ai bien Excel sur mon ordinateur", correct: false }
    ],
    explanation: "Tout traitement de données personnelles doit être documenté dans le registre des activités de traitement (article 30 du RGPD). Ce registre recense qui traite quelles données, pourquoi, et comment elles sont protégées.",
    tip: "💡 Le registre des traitements est obligatoire pour tout organisme traitant des données de santé."
  },
  {
    id: 3,
    chapter: 1,
    chapterTitle: "Les fondamentaux du RGPD",
    title: "Les 6 principes du RGPD",
    situation: "Pour la newsletter du cabinet, vous collectez les emails des patients. Vous en profitez pour aussi noter leur groupe sanguin 'au cas où'. Est-ce correct ?",
    image: "📧",
    choices: [
      { id: 'a', text: "Oui, plus on a d'informations, mieux c'est", correct: false },
      { id: 'b', text: "Non, je ne dois collecter que les données nécessaires à la finalité (ici l'email suffit)", correct: true },
      { id: 'c', text: "Oui, car le groupe sanguin est une information médicale utile", correct: false }
    ],
    explanation: "C'est le principe de minimisation des données (article 5.1.c du RGPD) : on ne collecte que les données strictement nécessaires à la finalité du traitement. Pour une newsletter, seul l'email est nécessaire.",
    tip: "💡 Les 6 principes du RGPD : Licéité, Finalité, Minimisation, Exactitude, Limitation de conservation, Intégrité et confidentialité."
  },
  // CHAPITRE 2 : Les données de santé
  {
    id: 4,
    chapter: 2,
    chapterTitle: "Les données de santé",
    title: "Une catégorie particulière",
    situation: "Un représentant pharmaceutique vous demande la liste des patients sous anticoagulants pour leur envoyer une brochure d'information. Que répondez-vous ?",
    image: "💊",
    choices: [
      { id: 'a', text: "Je lui donne la liste, c'est pour informer les patients", correct: false },
      { id: 'b', text: "Je refuse catégoriquement, les données de santé sont des données sensibles", correct: true },
      { id: 'c', text: "Je lui donne seulement les noms sans les adresses", correct: false }
    ],
    explanation: "Les données de santé sont des données sensibles (article 9 du RGPD). Leur traitement est interdit sauf exceptions très encadrées. Les partager avec un tiers commercial est strictement interdit, même partiellement.",
    tip: "💡 Les données sensibles incluent : santé, origine ethnique, opinions politiques, convictions religieuses, données génétiques et biométriques."
  },
  {
    id: 5,
    chapter: 2,
    chapterTitle: "Les données de santé",
    title: "Le secret médical",
    situation: "Mme Dupont, mère d'un patient de 17 ans, vous appelle pour connaître les résultats d'analyse de son fils. Comment réagissez-vous ?",
    image: "🔒",
    choices: [
      { id: 'a', text: "Je lui communique les résultats, elle est sa mère", correct: false },
      { id: 'b', text: "Je vérifie d'abord si le mineur a demandé le secret vis-à-vis de ses parents", correct: true },
      { id: 'c', text: "Je refuse de répondre à tout appel téléphonique", correct: false }
    ],
    explanation: "Un mineur peut demander le secret médical vis-à-vis de ses parents pour certains soins (contraception, IVG, etc.). Il faut toujours vérifier si cette demande a été formulée avant de communiquer des informations.",
    tip: "💡 Le secret médical s'applique à TOUS les professionnels de santé, y compris les secrétaires médicales."
  },
  {
    id: 6,
    chapter: 2,
    chapterTitle: "Les données de santé",
    title: "Les bases légales",
    situation: "Sur quelle base légale le cabinet traite-t-il principalement les données de santé des patients ?",
    image: "⚖️",
    choices: [
      { id: 'a', text: "Le consentement explicite du patient", correct: false },
      { id: 'b', text: "L'intérêt légitime du médecin", correct: false },
      { id: 'c', text: "La nécessité pour les soins de santé (article 9.2.h du RGPD)", correct: true }
    ],
    explanation: "Pour les soins médicaux, la base légale n'est pas le consentement mais la nécessité pour la médecine préventive, les diagnostics médicaux ou la prise en charge sanitaire (article 9.2.h). Le consentement aux soins est distinct du consentement RGPD.",
    tip: "💡 Les 6 bases légales du RGPD : Consentement, Contrat, Obligation légale, Intérêt vital, Mission de service public, Intérêt légitime."
  },
  // CHAPITRE 3 : Les droits des patients
  {
    id: 7,
    chapter: 3,
    chapterTitle: "Les droits des patients",
    title: "Droit d'accès",
    situation: "M. Bernard demande à consulter l'intégralité de son dossier médical. Il veut tout voir aujourd'hui. Quelle est votre réponse ?",
    image: "📂",
    choices: [
      { id: 'a', text: "Je lui dis que c'est impossible, le dossier est confidentiel", correct: false },
      { id: 'b', text: "Je l'informe qu'il a ce droit et que nous avons jusqu'à 1 mois pour lui fournir une copie", correct: true },
      { id: 'c', text: "Je lui imprime immédiatement tout le dossier", correct: false }
    ],
    explanation: "Le droit d'accès (article 15 du RGPD) permet à toute personne d'obtenir une copie de ses données. Le délai légal est d'1 mois (ou 8 jours pour un dossier médical selon le Code de la santé publique). La demande doit être formalisée.",
    tip: "💡 Le patient peut obtenir son dossier gratuitement. Des frais peuvent être demandés uniquement pour les copies supplémentaires."
  },
  {
    id: 8,
    chapter: 3,
    chapterTitle: "Les droits des patients",
    title: "Droit de rectification",
    situation: "Mme Martin signale que sa date de naissance est erronée dans son dossier. Que faites-vous ?",
    image: "✏️",
    choices: [
      { id: 'a', text: "Je lui demande une pièce d'identité et je corrige immédiatement", correct: true },
      { id: 'b', text: "Je lui dis qu'on ne peut pas modifier un dossier médical", correct: false },
      { id: 'c', text: "Je note sa demande mais j'attends la validation du médecin", correct: false }
    ],
    explanation: "Le droit de rectification (article 16 du RGPD) impose de corriger les données inexactes sans délai. Pour les données administratives comme la date de naissance, la correction peut être immédiate après vérification.",
    tip: "💡 Attention : les données médicales (diagnostics, comptes-rendus) ne peuvent pas être modifiées à la demande du patient, seul un addendum peut être ajouté."
  },
  {
    id: 9,
    chapter: 3,
    chapterTitle: "Les droits des patients",
    title: "Droit à l'effacement",
    situation: "Un patient demande la suppression totale de son dossier médical car il change de médecin. Devez-vous tout supprimer ?",
    image: "🗑️",
    choices: [
      { id: 'a', text: "Oui, c'est son droit absolu à l'effacement", correct: false },
      { id: 'b', text: "Non, les dossiers médicaux ont une durée légale de conservation de 20 ans", correct: true },
      { id: 'c', text: "Oui, mais seulement après accord du médecin", correct: false }
    ],
    explanation: "Le droit à l'effacement (article 17 du RGPD) n'est pas absolu. Les dossiers médicaux doivent être conservés 20 ans à partir de la dernière consultation (ou 28 ans pour les mineurs) selon le Code de la santé publique.",
    tip: "💡 À l'issue de la durée légale, les dossiers doivent être détruits de manière sécurisée (broyage, suppression définitive)."
  },
  // CHAPITRE 4 : Sécurité des données
  {
    id: 10,
    chapter: 4,
    chapterTitle: "La sécurité des données",
    title: "Violation de données",
    situation: "Vous réalisez que vous avez envoyé par email le compte-rendu médical de M. Durand à la mauvaise adresse email. Que faites-vous en premier ?",
    image: "🚨",
    choices: [
      { id: 'a', text: "J'espère que personne ne l'a lu et je n'en parle pas", correct: false },
      { id: 'b', text: "Je préviens immédiatement le responsable du cabinet", correct: true },
      { id: 'c', text: "J'envoie un email pour demander la suppression du message", correct: false }
    ],
    explanation: "Une violation de données doit être signalée immédiatement en interne. Le responsable de traitement doit notifier la CNIL sous 72h si la violation présente un risque. Cacher une violation aggrave la situation.",
    tip: "💡 Les violations incluent : accès non autorisé, perte de données, envoi à un mauvais destinataire, vol d'équipement, cyberattaque."
  },
  {
    id: 11,
    chapter: 4,
    chapterTitle: "La sécurité des données",
    title: "Le verrouillage de session",
    situation: "Vous devez vous absenter 5 minutes pour aller aux toilettes. L'écran affiche le dossier d'un patient. Que faites-vous ?",
    image: "🖥️",
    choices: [
      { id: 'a', text: "Je laisse comme ça, je reviens vite", correct: false },
      { id: 'b', text: "Je verrouille ma session avant de partir (Windows + L)", correct: true },
      { id: 'c', text: "Je ferme le dossier mais je reste connectée", correct: false }
    ],
    explanation: "Il faut toujours verrouiller sa session avant de quitter son poste, même brièvement. C'est une mesure de sécurité élémentaire pour protéger la confidentialité des données (article 32 du RGPD).",
    tip: "💡 Raccourci Windows : Win + L | Mac : Ctrl + Cmd + Q. Configurez aussi le verrouillage automatique après 5 min d'inactivité."
  },
  {
    id: 12,
    chapter: 4,
    chapterTitle: "La sécurité des données",
    title: "Phishing",
    situation: "Vous recevez un email de 'support-doctolib@gmail.com' demandant de vérifier vos identifiants en cliquant sur un lien. Que faites-vous ?",
    image: "🎣",
    choices: [
      { id: 'a', text: "Je clique pour vérifier, ça semble officiel", correct: false },
      { id: 'b', text: "Je ne clique pas, je signale l'email comme phishing et j'alerte le responsable informatique", correct: true },
      { id: 'c', text: "Je réponds pour demander plus d'informations", correct: false }
    ],
    explanation: "C'est une tentative de phishing ! Une adresse officielle n'utiliserait jamais @gmail.com. Ne jamais cliquer sur des liens suspects ni communiquer ses identifiants par email. Les cyberattaques ciblent souvent les établissements de santé.",
    tip: "💡 Vérifiez toujours l'adresse email de l'expéditeur. En cas de doute, contactez directement l'organisme par un autre canal."
  },
  // CHAPITRE 5 : Situations du quotidien
  {
    id: 13,
    chapter: 5,
    chapterTitle: "Le quotidien professionnel",
    title: "L'accueil téléphonique",
    situation: "Quelqu'un appelle en se présentant comme l'épouse de M. Leblanc. Elle veut savoir s'il a bien un rendez-vous aujourd'hui car il ne répond pas au téléphone. Que répondez-vous ?",
    image: "📞",
    choices: [
      { id: 'a', text: "Je confirme l'heure du rendez-vous, elle s'inquiète", correct: false },
      { id: 'b', text: "Je ne peux ni confirmer ni infirmer la présence d'un patient sans son accord préalable", correct: true },
      { id: 'c', text: "Je lui dis que je ne peux rien dire et je raccroche", correct: false }
    ],
    explanation: "Même confirmer qu'une personne est patiente du cabinet est une donnée personnelle. Sans accord préalable du patient ou procuration, vous ne pouvez rien communiquer à un tiers, même un proche.",
    tip: "💡 Proposez de prendre un message ou de demander au patient de rappeler lui-même son proche."
  },
  {
    id: 14,
    chapter: 5,
    chapterTitle: "Le quotidien professionnel",
    title: "La salle d'attente",
    situation: "En appelant le patient suivant, vous lancez habituellement : 'Monsieur Dumont, consultation pour votre suivi diabète !'. Est-ce approprié ?",
    image: "🪑",
    choices: [
      { id: 'a', text: "Oui, c'est pratique pour que le patient sache pourquoi il vient", correct: false },
      { id: 'b', text: "Non, je dois appeler uniquement par le nom sans mentionner le motif médical", correct: true },
      { id: 'c', text: "Non, je ne devrais pas appeler les patients à voix haute", correct: false }
    ],
    explanation: "Le motif de consultation est une donnée de santé confidentielle. L'annoncer en salle d'attente viole le secret médical. Appelez le patient uniquement par son nom, le motif sera discuté en privé.",
    tip: "💡 Certains cabinets utilisent des systèmes d'affichage avec numéros pour préserver totalement l'anonymat."
  },
  {
    id: 15,
    chapter: 5,
    chapterTitle: "Le quotidien professionnel",
    title: "La photocopieuse",
    situation: "Vous faites des photocopies d'ordonnances. Quelqu'un vous interrompt. Que faites-vous des documents ?",
    image: "🖨️",
    choices: [
      { id: 'a', text: "Je les laisse sur la photocopieuse, j'en ai pour 2 secondes", correct: false },
      { id: 'b', text: "Je prends tous les documents avec moi, même pour une courte interruption", correct: true },
      { id: 'c', text: "Je les retourne face cachée sur la machine", correct: false }
    ],
    explanation: "Les documents médicaux ne doivent jamais être laissés sans surveillance. Même quelques secondes suffisent pour qu'une personne non autorisée les consulte. C'est une règle de base de la confidentialité.",
    tip: "💡 Créez un réflexe : documents sensibles = toujours avec vous ou rangés en lieu sécurisé."
  },
  {
    id: 16,
    chapter: 5,
    chapterTitle: "Le quotidien professionnel",
    title: "Le fax (oui, ça existe encore !)",
    situation: "Vous devez envoyer des résultats d'analyse par fax à un spécialiste. Quelle précaution prenez-vous ?",
    image: "📠",
    choices: [
      { id: 'a', text: "J'envoie directement au numéro indiqué", correct: false },
      { id: 'b', text: "Je vérifie le numéro, j'appelle pour prévenir de l'envoi, et je demande confirmation de réception", correct: true },
      { id: 'c', text: "Je préfère scanner et envoyer par email, c'est plus simple", correct: false }
    ],
    explanation: "Le fax est encore utilisé dans le médical. Pour sécuriser l'envoi : vérifiez le numéro, prévenez le destinataire, demandez un accusé de réception. Un fax envoyé au mauvais numéro est une violation de données.",
    tip: "💡 L'email n'est pas nécessairement plus sécurisé ! Privilégiez les messageries sécurisées de santé (MSSanté)."
  },
  {
    id: 17,
    chapter: 5,
    chapterTitle: "Le quotidien professionnel",
    title: "Les conversations entre collègues",
    situation: "À la pause café, une collègue vous raconte qu'elle a vu que la femme du boulanger était venue pour un problème intime. Comment réagissez-vous ?",
    image: "☕",
    choices: [
      { id: 'a', text: "Je l'écoute, c'est juste une discussion entre collègues", correct: false },
      { id: 'b', text: "Je lui rappelle que ces discussions violent le secret médical, même entre collègues", correct: true },
      { id: 'c', text: "Je change de sujet sans rien dire", correct: false }
    ],
    explanation: "Le secret médical s'applique aussi entre collègues. Discuter des patients en dehors du cadre professionnel strict est une violation du secret médical, passible de sanctions pénales (1 an de prison, 15 000€ d'amende).",
    tip: "💡 On ne partage les informations médicales qu'avec les personnes qui en ont besoin pour la prise en charge du patient."
  },
  {
    id: 18,
    chapter: 5,
    chapterTitle: "Le quotidien professionnel",
    title: "La fin de journée",
    situation: "En partant le soir, vous constatez que des dossiers patients papier sont restés sur le bureau d'accueil. Que faites-vous ?",
    image: "🌙",
    choices: [
      { id: 'a', text: "Je les laisse, je les rangerai demain matin", correct: false },
      { id: 'b', text: "Je les range dans une armoire fermée à clé avant de partir", correct: true },
      { id: 'c', text: "Je les retourne face cachée", correct: false }
    ],
    explanation: "Les dossiers papier doivent être rangés dans des meubles fermés à clé en fin de journée. Un cabinet médical peut être cambriolé ou nettoyé par des personnes extérieures qui n'ont pas à voir ces documents.",
    tip: "💡 Politique du 'bureau propre' : en partant, aucun document sensible ne doit être visible ou accessible."
  }
];

const chapters = [
  { id: 1, title: "Les fondamentaux du RGPD", icon: "📚", color: "#3B82F6" },
  { id: 2, title: "Les données de santé", icon: "🏥", color: "#10B981" },
  { id: 3, title: "Les droits des patients", icon: "⚖️", color: "#8B5CF6" },
  { id: 4, title: "La sécurité des données", icon: "🔐", color: "#F59E0B" },
  { id: 5, title: "Le quotidien professionnel", icon: "💼", color: "#EC4899" }
];

const badges = [
  { id: 'first_perfect', name: "Sans faute", icon: "⭐", condition: "Répondre correctement à une question du premier coup", unlocked: false },
  { id: 'chapter_complete', name: "Chapitre maîtrisé", icon: "🏆", condition: "Terminer un chapitre entier", unlocked: false },
  { id: 'streak_3', name: "En série", icon: "🔥", condition: "3 bonnes réponses d'affilée", unlocked: false },
  { id: 'streak_5', name: "Inarrêtable", icon: "💫", condition: "5 bonnes réponses d'affilée", unlocked: false },
  { id: 'all_complete', name: "Expert RGPD", icon: "👑", condition: "Terminer tous les scénarios", unlocked: false },
  { id: 'quick_learner', name: "Bonne élève", icon: "📖", condition: "Lire toutes les explications", unlocked: false }
];

export default function App() {
  const [screen, setScreen] = useState('welcome');
  const [currentScenario, setCurrentScenario] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [completedScenarios, setCompletedScenarios] = useState([]);
  const [unlockedBadges, setUnlockedBadges] = useState([]);
  const [playerName, setPlayerName] = useState('');
  const [explanationsRead, setExplanationsRead] = useState(0);

  const getChapterProgress = (chapterId) => {
    const chapterScenarios = scenarios.filter(s => s.chapter === chapterId);
    const completed = chapterScenarios.filter(s => completedScenarios.includes(s.id));
    return { completed: completed.length, total: chapterScenarios.length };
  };

  const unlockBadge = (badgeId) => {
    if (!unlockedBadges.includes(badgeId)) {
      setUnlockedBadges([...unlockedBadges, badgeId]);
    }
  };

  const handleAnswer = (choice) => {
    setSelectedAnswer(choice);
    setShowResult(true);
    setExplanationsRead(prev => prev + 1);

    if (choice.correct) {
      setScore(prev => prev + 100);
      setStreak(prev => prev + 1);
      
      if (streak + 1 >= 3) unlockBadge('streak_3');
      if (streak + 1 >= 5) unlockBadge('streak_5');
      if (!completedScenarios.includes(currentScenario.id)) {
        unlockBadge('first_perfect');
      }
    } else {
      setStreak(0);
    }

    if (!completedScenarios.includes(currentScenario.id)) {
      setCompletedScenarios([...completedScenarios, currentScenario.id]);
    }
  };

  const nextScenario = () => {
    setSelectedAnswer(null);
    setShowResult(false);
    
    const currentIndex = scenarios.findIndex(s => s.id === currentScenario.id);
    if (currentIndex < scenarios.length - 1) {
      setCurrentScenario(scenarios[currentIndex + 1]);
    } else {
      unlockBadge('all_complete');
      setScreen('results');
    }

    // Check chapter completion
    const chapterScenarios = scenarios.filter(s => s.chapter === currentScenario.chapter);
    const completedInChapter = chapterScenarios.filter(s => 
      [...completedScenarios, currentScenario.id].includes(s.id)
    );
    if (completedInChapter.length === chapterScenarios.length) {
      unlockBadge('chapter_complete');
    }

    if (explanationsRead >= scenarios.length - 1) {
      unlockBadge('quick_learner');
    }
  };

  const startChapter = (chapterId) => {
    const chapterScenarios = scenarios.filter(s => s.chapter === chapterId);
    const firstIncomplete = chapterScenarios.find(s => !completedScenarios.includes(s.id));
    setCurrentScenario(firstIncomplete || chapterScenarios[0]);
    setScreen('game');
  };

  const totalProgress = Math.round((completedScenarios.length / scenarios.length) * 100);

  // Welcome Screen
  if (screen === 'welcome') {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
        fontFamily: "'Outfit', sans-serif",
        position: 'relative',
        overflow: 'hidden'
      }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
          
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(5deg); }
          }
          
          @keyframes pulse {
            0%, 100% { opacity: 0.4; }
            50% { opacity: 0.8; }
          }
          
          @keyframes slideUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
          
          .float-icon {
            animation: float 6s ease-in-out infinite;
          }
          
          .pulse-bg {
            animation: pulse 4s ease-in-out infinite;
          }
          
          .slide-up {
            animation: slideUp 0.8s ease-out forwards;
          }
          
          .slide-up-delay-1 { animation-delay: 0.1s; opacity: 0; }
          .slide-up-delay-2 { animation-delay: 0.2s; opacity: 0; }
          .slide-up-delay-3 { animation-delay: 0.3s; opacity: 0; }
          .slide-up-delay-4 { animation-delay: 0.4s; opacity: 0; }
        `}</style>

        {/* Background decorations */}
        <div style={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          fontSize: '120px',
          opacity: 0.1
        }} className="float-icon">🏥</div>
        <div style={{
          position: 'absolute',
          bottom: '15%',
          right: '10%',
          fontSize: '100px',
          opacity: 0.1,
          animationDelay: '2s'
        }} className="float-icon">🔒</div>
        <div style={{
          position: 'absolute',
          top: '50%',
          right: '5%',
          fontSize: '80px',
          opacity: 0.1,
          animationDelay: '4s'
        }} className="float-icon">📋</div>

        {/* Gradient orbs */}
        <div className="pulse-bg" style={{
          position: 'absolute',
          top: '-20%',
          right: '-10%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%)',
          borderRadius: '50%'
        }}></div>
        <div className="pulse-bg" style={{
          position: 'absolute',
          bottom: '-20%',
          left: '-10%',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(16, 185, 129, 0.2) 0%, transparent 70%)',
          borderRadius: '50%',
          animationDelay: '2s'
        }}></div>

        <div style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px 20px',
          position: 'relative',
          zIndex: 1
        }}>
          <div className="slide-up" style={{
            background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.2) 0%, rgba(16, 185, 129, 0.2) 100%)',
            padding: '20px 40px',
            borderRadius: '100px',
            marginBottom: '30px',
            border: '1px solid rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)'
          }}>
            <span style={{ fontSize: '14px', color: '#94a3b8', letterSpacing: '3px', textTransform: 'uppercase' }}>
              Formation Interactive
            </span>
          </div>

          <h1 className="slide-up slide-up-delay-1" style={{
            fontSize: 'clamp(48px, 8vw, 80px)',
            fontWeight: 800,
            color: 'white',
            textAlign: 'center',
            marginBottom: '10px',
            lineHeight: 1.1
          }}>
            Mission <span style={{
              background: 'linear-gradient(135deg, #3B82F6 0%, #10B981 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>RGPD</span>
          </h1>

          <p className="slide-up slide-up-delay-2" style={{
            fontSize: 'clamp(20px, 3vw, 28px)',
            color: '#64748b',
            textAlign: 'center',
            marginBottom: '50px',
            fontWeight: 300
          }}>
            Cabinet Médical
          </p>

          <div className="slide-up slide-up-delay-3" style={{
            background: 'rgba(255,255,255,0.05)',
            backdropFilter: 'blur(20px)',
            borderRadius: '24px',
            padding: '40px',
            maxWidth: '500px',
            width: '100%',
            border: '1px solid rgba(255,255,255,0.1)',
            marginBottom: '30px'
          }}>
            <p style={{
              color: '#94a3b8',
              fontSize: '16px',
              lineHeight: 1.7,
              marginBottom: '30px',
              textAlign: 'center'
            }}>
              Incarnez une secrétaire médicale et apprenez à protéger les données de vos patients à travers des situations réalistes du quotidien.
            </p>

            <div style={{ marginBottom: '30px' }}>
              <label style={{
                display: 'block',
                color: '#64748b',
                fontSize: '14px',
                marginBottom: '10px',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>Votre prénom</label>
              <input
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="Entrez votre prénom..."
                style={{
                  width: '100%',
                  padding: '16px 20px',
                  fontSize: '18px',
                  borderRadius: '12px',
                  border: '2px solid rgba(255,255,255,0.1)',
                  background: 'rgba(0,0,0,0.3)',
                  color: 'white',
                  outline: 'none',
                  transition: 'all 0.3s ease',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => e.target.style.borderColor = '#3B82F6'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
              />
            </div>

            <button
              onClick={() => playerName.trim() && setScreen('chapters')}
              disabled={!playerName.trim()}
              style={{
                width: '100%',
                padding: '18px 40px',
                fontSize: '18px',
                fontWeight: 600,
                color: 'white',
                background: playerName.trim() 
                  ? 'linear-gradient(135deg, #3B82F6 0%, #10B981 100%)'
                  : 'rgba(255,255,255,0.1)',
                border: 'none',
                borderRadius: '12px',
                cursor: playerName.trim() ? 'pointer' : 'not-allowed',
                transition: 'all 0.3s ease',
                transform: 'scale(1)',
                boxShadow: playerName.trim() ? '0 10px 40px rgba(59, 130, 246, 0.3)' : 'none'
              }}
              onMouseEnter={(e) => {
                if (playerName.trim()) {
                  e.target.style.transform = 'scale(1.02)';
                  e.target.style.boxShadow = '0 15px 50px rgba(59, 130, 246, 0.4)';
                }
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'scale(1)';
                e.target.style.boxShadow = playerName.trim() ? '0 10px 40px rgba(59, 130, 246, 0.3)' : 'none';
              }}
            >
              Commencer la mission →
            </button>
          </div>

          <div className="slide-up slide-up-delay-4" style={{
            display: 'flex',
            gap: '40px',
            color: '#64748b',
            fontSize: '14px'
          }}>
            <span>🎯 18 scénarios</span>
            <span>🏆 6 badges</span>
            <span>⏱️ ~30 min</span>
          </div>
        </div>
      </div>
    );
  }

  // Chapters Screen
  if (screen === 'chapters') {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        fontFamily: "'Outfit', sans-serif",
        padding: '40px 20px'
      }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
        `}</style>

        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          {/* Header */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '50px',
            flexWrap: 'wrap',
            gap: '20px'
          }}>
            <div>
              <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '5px' }}>
                Bienvenue, {playerName} !
              </p>
              <h2 style={{ color: 'white', fontSize: '28px', fontWeight: 700, margin: 0 }}>
                Choisissez votre chapitre
              </h2>
            </div>
            <div style={{
              display: 'flex',
              gap: '20px',
              alignItems: 'center'
            }}>
              <div style={{
                background: 'rgba(59, 130, 246, 0.2)',
                padding: '12px 24px',
                borderRadius: '50px',
                border: '1px solid rgba(59, 130, 246, 0.3)'
              }}>
                <span style={{ color: '#3B82F6', fontWeight: 600, fontSize: '18px' }}>
                  {score} pts
                </span>
              </div>
              <button
                onClick={() => setScreen('badges')}
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '50px',
                  padding: '12px 24px',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                🏆 {unlockedBadges.length}/{badges.length}
              </button>
            </div>
          </div>

          {/* Progress bar */}
          <div style={{
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '100px',
            height: '8px',
            marginBottom: '50px',
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${totalProgress}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #3B82F6, #10B981)',
              borderRadius: '100px',
              transition: 'width 0.5s ease'
            }}></div>
          </div>

          {/* Chapters grid */}
          <div style={{
            display: 'grid',
            gap: '20px'
          }}>
            {chapters.map((chapter, index) => {
              const progress = getChapterProgress(chapter.id);
              const isComplete = progress.completed === progress.total;
              
              return (
                <div
                  key={chapter.id}
                  onClick={() => startChapter(chapter.id)}
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    borderRadius: '20px',
                    padding: '30px',
                    cursor: 'pointer',
                    border: `2px solid ${isComplete ? chapter.color : 'rgba(255,255,255,0.1)'}`,
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '25px'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateX(10px)';
                    e.currentTarget.style.borderColor = chapter.color;
                    e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateX(0)';
                    e.currentTarget.style.borderColor = isComplete ? chapter.color : 'rgba(255,255,255,0.1)';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                  }}
                >
                  <div style={{
                    width: '70px',
                    height: '70px',
                    borderRadius: '16px',
                    background: `linear-gradient(135deg, ${chapter.color}33, ${chapter.color}11)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '32px',
                    flexShrink: 0
                  }}>
                    {chapter.icon}
                  </div>
                  
                  <div style={{ flex: 1 }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '10px'
                    }}>
                      <h3 style={{
                        color: 'white',
                        fontSize: '20px',
                        fontWeight: 600,
                        margin: 0
                      }}>
                        <span style={{ color: '#64748b', marginRight: '10px' }}>
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        {chapter.title}
                      </h3>
                      {isComplete && (
                        <span style={{
                          background: chapter.color,
                          color: 'white',
                          padding: '6px 14px',
                          borderRadius: '50px',
                          fontSize: '12px',
                          fontWeight: 600
                        }}>
                          ✓ Complété
                        </span>
                      )}
                    </div>
                    
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '15px'
                    }}>
                      <div style={{
                        flex: 1,
                        height: '6px',
                        background: 'rgba(255,255,255,0.1)',
                        borderRadius: '100px',
                        overflow: 'hidden'
                      }}>
                        <div style={{
                          width: `${(progress.completed / progress.total) * 100}%`,
                          height: '100%',
                          background: chapter.color,
                          borderRadius: '100px',
                          transition: 'width 0.5s ease'
                        }}></div>
                      </div>
                      <span style={{ color: '#64748b', fontSize: '14px', whiteSpace: 'nowrap' }}>
                        {progress.completed}/{progress.total}
                      </span>
                    </div>
                  </div>

                  <div style={{
                    color: chapter.color,
                    fontSize: '24px'
                  }}>
                    →
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Badges Screen
  if (screen === 'badges') {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        fontFamily: "'Outfit', sans-serif",
        padding: '40px 20px'
      }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
        `}</style>

        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <button
            onClick={() => setScreen('chapters')}
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: 'none',
              borderRadius: '50px',
              padding: '12px 24px',
              color: 'white',
              cursor: 'pointer',
              fontSize: '16px',
              marginBottom: '30px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            ← Retour aux chapitres
          </button>

          <h2 style={{
            color: 'white',
            fontSize: '32px',
            fontWeight: 700,
            marginBottom: '40px',
            textAlign: 'center'
          }}>
            🏆 Vos Badges
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '20px'
          }}>
            {badges.map(badge => {
              const isUnlocked = unlockedBadges.includes(badge.id);
              
              return (
                <div
                  key={badge.id}
                  style={{
                    background: isUnlocked 
                      ? 'linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(16, 185, 129, 0.2))'
                      : 'rgba(255,255,255,0.03)',
                    borderRadius: '20px',
                    padding: '30px',
                    textAlign: 'center',
                    border: isUnlocked 
                      ? '2px solid rgba(59, 130, 246, 0.5)'
                      : '2px solid rgba(255,255,255,0.05)',
                    opacity: isUnlocked ? 1 : 0.5,
                    transition: 'all 0.3s ease'
                  }}
                >
                  <div style={{
                    fontSize: '50px',
                    marginBottom: '15px',
                    filter: isUnlocked ? 'none' : 'grayscale(100%)'
                  }}>
                    {badge.icon}
                  </div>
                  <h3 style={{
                    color: 'white',
                    fontSize: '18px',
                    fontWeight: 600,
                    marginBottom: '10px'
                  }}>
                    {badge.name}
                  </h3>
                  <p style={{
                    color: '#64748b',
                    fontSize: '14px',
                    lineHeight: 1.5
                  }}>
                    {badge.condition}
                  </p>
                  {isUnlocked && (
                    <div style={{
                      marginTop: '15px',
                      color: '#10B981',
                      fontSize: '14px',
                      fontWeight: 600
                    }}>
                      ✓ Débloqué !
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Game Screen
  if (screen === 'game' && currentScenario) {
    const chapter = chapters.find(c => c.id === currentScenario.chapter);
    
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        fontFamily: "'Outfit', sans-serif",
        padding: '30px 20px'
      }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
          
          @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
          }
          
          @keyframes celebrate {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
          }
          
          .shake { animation: shake 0.5s ease-in-out; }
          .celebrate { animation: celebrate 0.5s ease-in-out; }
        `}</style>

        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {/* Top bar */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '30px',
            flexWrap: 'wrap',
            gap: '15px'
          }}>
            <button
              onClick={() => setScreen('chapters')}
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: 'none',
                borderRadius: '50px',
                padding: '10px 20px',
                color: 'white',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              ← Chapitres
            </button>
            
            <div style={{
              display: 'flex',
              gap: '15px',
              alignItems: 'center'
            }}>
              {streak >= 3 && (
                <div style={{
                  background: 'rgba(251, 146, 60, 0.2)',
                  padding: '8px 16px',
                  borderRadius: '50px',
                  border: '1px solid rgba(251, 146, 60, 0.5)',
                  color: '#FB923C',
                  fontSize: '14px',
                  fontWeight: 600
                }}>
                  🔥 {streak} d'affilée
                </div>
              )}
              <div style={{
                background: 'rgba(59, 130, 246, 0.2)',
                padding: '10px 20px',
                borderRadius: '50px',
                border: '1px solid rgba(59, 130, 246, 0.3)',
                color: '#3B82F6',
                fontWeight: 600
              }}>
                {score} pts
              </div>
            </div>
          </div>

          {/* Chapter badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            background: `${chapter.color}22`,
            padding: '10px 20px',
            borderRadius: '50px',
            marginBottom: '20px',
            border: `1px solid ${chapter.color}44`
          }}>
            <span style={{ fontSize: '20px' }}>{chapter.icon}</span>
            <span style={{ color: chapter.color, fontWeight: 500 }}>
              {chapter.title}
            </span>
          </div>

          {/* Scenario card */}
          <div style={{
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '24px',
            overflow: 'hidden',
            border: '1px solid rgba(255,255,255,0.1)'
          }}>
            {/* Scenario header */}
            <div style={{
              background: `linear-gradient(135deg, ${chapter.color}33, ${chapter.color}11)`,
              padding: '30px',
              borderBottom: '1px solid rgba(255,255,255,0.1)'
            }}>
              <div style={{
                fontSize: '60px',
                textAlign: 'center',
                marginBottom: '15px'
              }}>
                {currentScenario.image}
              </div>
              <h2 style={{
                color: 'white',
                fontSize: '24px',
                fontWeight: 700,
                textAlign: 'center',
                margin: 0
              }}>
                {currentScenario.title}
              </h2>
            </div>

            {/* Situation */}
            <div style={{ padding: '30px' }}>
              <p style={{
                color: '#e2e8f0',
                fontSize: '18px',
                lineHeight: 1.7,
                marginBottom: '30px'
              }}>
                {currentScenario.situation}
              </p>

              {/* Choices */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {currentScenario.choices.map((choice, index) => {
                  const isSelected = selectedAnswer?.id === choice.id;
                  const showCorrect = showResult && choice.correct;
                  const showIncorrect = showResult && isSelected && !choice.correct;
                  
                  let bgColor = 'rgba(255,255,255,0.05)';
                  let borderColor = 'rgba(255,255,255,0.1)';
                  
                  if (showCorrect) {
                    bgColor = 'rgba(16, 185, 129, 0.2)';
                    borderColor = '#10B981';
                  } else if (showIncorrect) {
                    bgColor = 'rgba(239, 68, 68, 0.2)';
                    borderColor = '#EF4444';
                  } else if (isSelected) {
                    bgColor = 'rgba(59, 130, 246, 0.2)';
                    borderColor = '#3B82F6';
                  }

                  return (
                    <button
                      key={choice.id}
                      onClick={() => !showResult && handleAnswer(choice)}
                      disabled={showResult}
                      className={showIncorrect ? 'shake' : showCorrect ? 'celebrate' : ''}
                      style={{
                        width: '100%',
                        padding: '20px 24px',
                        background: bgColor,
                        border: `2px solid ${borderColor}`,
                        borderRadius: '16px',
                        cursor: showResult ? 'default' : 'pointer',
                        textAlign: 'left',
                        transition: 'all 0.3s ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '15px'
                      }}
                      onMouseEnter={(e) => {
                        if (!showResult) {
                          e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                          e.currentTarget.style.borderColor = chapter.color;
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!showResult && !isSelected) {
                          e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                        }
                      }}
                    >
                      <span style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '10px',
                        background: showCorrect ? '#10B981' : showIncorrect ? '#EF4444' : 'rgba(255,255,255,0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: 600,
                        flexShrink: 0
                      }}>
                        {showCorrect ? '✓' : showIncorrect ? '✗' : String.fromCharCode(65 + index)}
                      </span>
                      <span style={{
                        color: '#e2e8f0',
                        fontSize: '16px',
                        lineHeight: 1.5
                      }}>
                        {choice.text}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Explanation */}
            {showResult && (
              <div style={{
                background: selectedAnswer?.correct 
                  ? 'rgba(16, 185, 129, 0.1)'
                  : 'rgba(239, 68, 68, 0.1)',
                padding: '30px',
                borderTop: `1px solid ${selectedAnswer?.correct ? '#10B98133' : '#EF444433'}`
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '15px'
                }}>
                  <span style={{ fontSize: '24px' }}>
                    {selectedAnswer?.correct ? '🎉' : '📚'}
                  </span>
                  <h3 style={{
                    color: selectedAnswer?.correct ? '#10B981' : '#EF4444',
                    fontSize: '20px',
                    fontWeight: 700,
                    margin: 0
                  }}>
                    {selectedAnswer?.correct ? 'Excellent !' : 'Pas tout à fait...'}
                  </h3>
                </div>
                
                <p style={{
                  color: '#cbd5e1',
                  fontSize: '16px',
                  lineHeight: 1.7,
                  marginBottom: '20px'
                }}>
                  {currentScenario.explanation}
                </p>

                <div style={{
                  background: 'rgba(59, 130, 246, 0.1)',
                  padding: '15px 20px',
                  borderRadius: '12px',
                  border: '1px solid rgba(59, 130, 246, 0.3)'
                }}>
                  <p style={{
                    color: '#93c5fd',
                    fontSize: '15px',
                    lineHeight: 1.6,
                    margin: 0
                  }}>
                    {currentScenario.tip}
                  </p>
                </div>

                <button
                  onClick={nextScenario}
                  style={{
                    width: '100%',
                    marginTop: '25px',
                    padding: '18px',
                    fontSize: '18px',
                    fontWeight: 600,
                    color: 'white',
                    background: 'linear-gradient(135deg, #3B82F6, #10B981)',
                    border: 'none',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'scale(1.02)';
                    e.target.style.boxShadow = '0 10px 40px rgba(59, 130, 246, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'scale(1)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  {scenarios.findIndex(s => s.id === currentScenario.id) < scenarios.length - 1 
                    ? 'Situation suivante →' 
                    : 'Voir les résultats →'}
                </button>
              </div>
            )}
          </div>

          {/* Progress indicator */}
          <div style={{
            marginTop: '25px',
            display: 'flex',
            justifyContent: 'center',
            gap: '8px'
          }}>
            {scenarios.map((s, i) => (
              <div
                key={s.id}
                style={{
                  width: s.id === currentScenario.id ? '24px' : '8px',
                  height: '8px',
                  borderRadius: '100px',
                  background: completedScenarios.includes(s.id) 
                    ? '#10B981' 
                    : s.id === currentScenario.id 
                      ? '#3B82F6'
                      : 'rgba(255,255,255,0.2)',
                  transition: 'all 0.3s ease'
                }}
              ></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Results Screen
  if (screen === 'results') {
    const percentage = Math.round((completedScenarios.length / scenarios.length) * 100);
    
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        fontFamily: "'Outfit', sans-serif",
        padding: '40px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
          
          @keyframes confetti {
            0% { transform: translateY(0) rotate(0deg); opacity: 1; }
            100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
          }
        `}</style>

        <div style={{
          maxWidth: '600px',
          width: '100%',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '80px', marginBottom: '20px' }}>
            {percentage >= 80 ? '🎉' : percentage >= 50 ? '👏' : '💪'}
          </div>

          <h1 style={{
            color: 'white',
            fontSize: '40px',
            fontWeight: 800,
            marginBottom: '10px'
          }}>
            {percentage >= 80 ? 'Félicitations !' : percentage >= 50 ? 'Bien joué !' : 'Continue tes efforts !'}
          </h1>

          <p style={{
            color: '#64748b',
            fontSize: '20px',
            marginBottom: '40px'
          }}>
            {playerName}, tu as terminé la formation RGPD
          </p>

          <div style={{
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '24px',
            padding: '40px',
            marginBottom: '30px'
          }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '30px',
              marginBottom: '30px'
            }}>
              <div>
                <div style={{
                  fontSize: '40px',
                  fontWeight: 800,
                  background: 'linear-gradient(135deg, #3B82F6, #10B981)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  marginBottom: '5px'
                }}>
                  {score}
                </div>
                <div style={{ color: '#64748b', fontSize: '14px' }}>Points</div>
              </div>
              <div>
                <div style={{
                  fontSize: '40px',
                  fontWeight: 800,
                  color: '#10B981',
                  marginBottom: '5px'
                }}>
                  {completedScenarios.length}/{scenarios.length}
                </div>
                <div style={{ color: '#64748b', fontSize: '14px' }}>Scénarios</div>
              </div>
              <div>
                <div style={{
                  fontSize: '40px',
                  fontWeight: 800,
                  color: '#F59E0B',
                  marginBottom: '5px'
                }}>
                  {unlockedBadges.length}
                </div>
                <div style={{ color: '#64748b', fontSize: '14px' }}>Badges</div>
              </div>
            </div>

            {unlockedBadges.length > 0 && (
              <div>
                <p style={{
                  color: '#94a3b8',
                  fontSize: '14px',
                  marginBottom: '15px',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}>
                  Badges débloqués
                </p>
                <div style={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: '15px',
                  flexWrap: 'wrap'
                }}>
                  {badges.filter(b => unlockedBadges.includes(b.id)).map(badge => (
                    <div
                      key={badge.id}
                      style={{
                        background: 'rgba(255,255,255,0.1)',
                        padding: '15px 20px',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px'
                      }}
                    >
                      <span style={{ fontSize: '24px' }}>{badge.icon}</span>
                      <span style={{ color: 'white', fontWeight: 500 }}>{badge.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div style={{
            display: 'flex',
            gap: '15px',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button
              onClick={() => setScreen('chapters')}
              style={{
                padding: '16px 32px',
                fontSize: '16px',
                fontWeight: 600,
                color: 'white',
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '12px',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              Revoir les chapitres
            </button>
            <button
              onClick={() => {
                setScore(0);
                setStreak(0);
                setCompletedScenarios([]);
                setUnlockedBadges([]);
                setCurrentScenario(scenarios[0]);
                setScreen('game');
              }}
              style={{
                padding: '16px 32px',
                fontSize: '16px',
                fontWeight: 600,
                color: 'white',
                background: 'linear-gradient(135deg, #3B82F6, #10B981)',
                border: 'none',
                borderRadius: '12px',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              Recommencer →
            </button>
          </div>

          <p style={{
            color: '#475569',
            fontSize: '14px',
            marginTop: '40px',
            lineHeight: 1.6
          }}>
            Tu es maintenant mieux préparée pour protéger les données de tes patients ! 
            N'hésite pas à refaire le jeu pour consolider tes connaissances.
          </p>
        </div>
      </div>
    );
  }

  return null;
}
