// Trinque — deck de cartes.
// Jetons : {p1} {p2} {p3} = joueurs tirés au hasard (différents) ; {g1}..{g5} = gorgées (ajustées selon l'intensité).
// Par mode : vote[] (question "Qui est le plus susceptible de…"), jamais[] ("Je n'ai jamais…"),
// pref[] (["A","B"] tu préfères), cards[] ({t:type, x:texte, r:texte de fin pour une règle}).
// Types de cards : action, defi, regle, jeu, verite, duel, tous.
// Pour ajouter des cartes : voir le skill trinque (C:\Users\nilsv\.claude\skills\trinque\SKILL.md).

window.MODES = [
  { id: 'apero',   name: 'Apéro',       desc: 'Pour chauffer la salle, gentil et rigolo.' },
  { id: 'soiree',  name: 'Soirée',      desc: 'Le classique : défis, votes, règles qui durent.' },
  { id: 'chaos',   name: 'Chaos',       desc: 'Débile, bruyant, imprévisible.' },
  { id: 'confess', name: 'Confessions', desc: 'Vérités et « je n\'ai jamais » qui piquent.' },
  { id: 'hot',     name: 'Hot',         desc: 'Coquin, entre adultes consentants. On peut toujours boire à la place.' },
  { id: 'hard',    name: 'Hard',        desc: 'Gages qui piquent, téléphones déverrouillés, zéro filtre. Pour les soirées sans limites.' }
];

window.DECK = {
  apero: {
    vote: [
      'rater son avion', 'adopter trois chats d\'un coup', 'devenir célèbre sur TikTok', 'se perdre avec un GPS',
      'pleurer devant un dessin animé', 'oublier l\'anniversaire de sa mère', 'finir maire de son village',
      'commander une pizza à 4 h du matin', 'parler à ses plantes', 'gagner à un jeu télé',
      'arriver en retard à son propre mariage', 'survivre le plus longtemps sur une île déserte',
      'envoyer un message vocal de 6 minutes', 'tout plaquer pour ouvrir un bar à la plage'
    ],
    jamais: [
      'dormi à la belle étoile', 'chanté au karaoké', 'raté un train en le voyant partir', 'menti sur mon âge',
      'fait une nuit blanche pour réviser', 'mangé un plat tombé par terre', 'pris l\'avion seul',
      'oublié le prénom de quelqu\'un en pleine conversation', 'cassé mon téléphone', 'fait du camping',
      'regardé une série entière en un week-end', 'été recalé à l\'entrée d\'une boîte'
    ],
    pref: [
      ['la plage', 'la montagne'], ['ne plus jamais boire de café', 'ne plus jamais boire d\'alcool'],
      ['voyager dans le passé', 'voyager dans le futur'], ['un chien', 'un chat'],
      ['vivre sans musique', 'vivre sans films'], ['pizza', 'burger'], ['être drôle', 'être beau']
    ],
    cards: [
      { t: 'tous', x: 'Tout le monde trinque ! Le dernier à lever son verre boit {g1}.' },
      { t: 'tous', x: 'Ceux qui portent du noir boivent {g1}.' },
      { t: 'tous', x: 'Le plus jeune de la table distribue {g2}.' },
      { t: 'tous', x: 'Ceux qui ont un frère ou une sœur boivent {g1}. Enfant unique : distribue {g1}.' },
      { t: 'tous', x: 'Ceux qui sont arrivés en retard ce soir boivent {g2}.' },
      { t: 'tous', x: 'Le dernier à avoir posté une story boit {g1}.' },
      { t: 'action', x: '{p1}, raconte ton pire rendez-vous en 30 secondes, ou bois {g3}.' },
      { t: 'action', x: '{p1}, fais un compliment sincère à {p2}. Si ça fait rire quelqu\'un, tu bois {g1}.' },
      { t: 'action', x: '{p1}, imite la personne à ta gauche jusqu\'à ce que quelqu\'un devine. Raté ? Bois {g2}.' },
      { t: 'action', x: '{p1}, montre la dernière photo de ta galerie ou bois {g3}.' },
      { t: 'action', x: '{p1}, porte un toast à {p2} en une phrase. Tout le monde boit {g1}.' },
      { t: 'jeu', x: 'Catégorie : marques de bière. {p1} commence, on tourne dans le sens horaire. Le premier qui sèche ou répète boit {g2}.' },
      { t: 'jeu', x: 'Catégorie : pays qui commencent par M. {p1} commence. Le premier qui sèche boit {g2}.' },
      { t: 'jeu', x: 'Catégorie : chanteurs français. {p1} commence. Le premier qui sèche boit {g2}.' },
      { t: 'jeu', x: 'Rimes en « -ette ». {p1} commence. Le premier qui bloque boit {g2}.' },
      { t: 'jeu', x: '{p1} pense à un objet dans la pièce. Les autres ont 10 questions oui/non pour trouver. Trouvé : {p1} boit {g2}. Sinon tout le monde boit {g1}.' },
      { t: 'duel', x: '{p1} contre {p2} : pierre-feuille-ciseaux en deux manches gagnantes. Le perdant boit {g2}.' },
      { t: 'duel', x: '{p1} contre {p2} : concours de regard. Le premier qui rit ou détourne les yeux boit {g2}.' },
      { t: 'regle', x: '{p1} est le maître des questions : quiconque répond à une de ses questions boit {g1}.', r: '{p1} n\'est plus maître des questions.' },
      { t: 'regle', x: 'Interdit de dire « oui » ou « non ». Chaque faute : {g1}.', r: 'Vous pouvez de nouveau dire oui et non.' },
      { t: 'regle', x: 'Interdit de prononcer le prénom de quelqu\'un. Chaque faute : {g1}.', r: 'Les prénoms sont de nouveau autorisés.' },
      { t: 'verite', x: '{p1}, quel est ton plaisir coupable musical ? Refuse et bois {g2}.' },
      { t: 'verite', x: '{p1}, quelle est la chose la plus chère que tu aies achetée sur un coup de tête ?' },
      { t: 'defi', x: '{p1}, parle avec un accent du Sud jusqu\'à ton prochain tour. Oubli : {g1} à chaque fois.' }
    ]
  },

  soiree: {
    vote: [
      'finir la soirée en pleurs', 'envoyer un message à son ex ce soir', 'se faire virer pour une bêtise',
      'avoir un compte secret sur les réseaux', 'mentir pour éviter une soirée', 'se réveiller dans une autre ville',
      'draguer le serveur', 'perdre ses clés ce soir', 'finir avec un tatouage regretté', 'faire un discours de mariage gênant',
      'avoir déjà été bloqué par quelqu\'un ici', 'se marier à Las Vegas sur un coup de tête', 'stalker un crush pendant 2 h',
      'partir sans dire au revoir', 'avoir le pire historique de recherche', 'tomber amoureux en vacances',
      'être le premier à dormir ce soir', 'se battre pour la dernière part'
    ],
    jamais: [
      'envoyé un message au mauvais destinataire', 'fait semblant d\'être malade pour sécher', 'embrassé quelqu\'un de cette pièce',
      'été viré d\'un bar', 'pleuré pour éviter une amende', 'ghosté quelqu\'un', 'dragué via une appli de rencontre',
      'oublié ce que j\'ai fait une soirée', 'vomi dans un taxi', 'menti dans ce jeu', 'eu un crush sur le copain ou la copine d\'un ami',
      'utilisé une fausse excuse pour quitter un date', 'fouillé le téléphone de quelqu\'un', 'été amoureux de deux personnes en même temps',
      'mangé quelque chose de périmé exprès', 'fait un faux compte'
    ],
    pref: [
      ['lire tous tes messages à voix haute', 'montrer ton historique de recherche'],
      ['sortir avec ton ex', 'sortir avec l\'ex de ton meilleur ami'], ['être riche et seul', 'fauché et entouré'],
      ['tout savoir sur ton futur', 'tout oublier de ton passé'], ['perdre ton téléphone', 'perdre ton portefeuille'],
      ['savoir qui parle de toi', 'savoir ce qu\'on dit de toi'], ['un date parfait sans lendemain', 'un mauvais date qui dure']
    ],
    cards: [
      { t: 'tous', x: 'Cascade ! {p1} commence à boire, puis tout le monde le suit dans l\'ordre. Personne ne s\'arrête avant celui d\'avant.' },
      { t: 'tous', x: 'Tous ceux qui sont célibataires boivent {g2}. Les couples trinquent entre eux.' },
      { t: 'tous', x: 'Le dernier à toucher son nez boit {g2}.' },
      { t: 'tous', x: 'Chacun montre son temps d\'écran de la semaine. Le record boit {g3}.' },
      { t: 'tous', x: 'Ceux qui ont déjà fumé une cigarette en soirée boivent {g1}.' },
      { t: 'tous', x: 'Le dernier à lever la main boit {g2}. Go !' },
      { t: 'action', x: '{p1}, laisse {p2} écrire ta prochaine story ou bois {g3}.' },
      { t: 'action', x: '{p1}, appelle le dernier contact de ton journal d\'appels et dis-lui « je pensais à toi ». Sinon {g4}.' },
      { t: 'action', x: '{p1}, lis à voix haute ton dernier message envoyé. Refus : {g3}.' },
      { t: 'action', x: '{p1}, échange un vêtement avec {p2} jusqu\'à la fin de la partie, ou buvez {g2} chacun.' },
      { t: 'action', x: '{p1}, {p2} a le droit de poser son doigt sur ton écran d\'accueil : tu ouvres l\'appli qu\'il ou elle choisit. Refus : {g3}.' },
      { t: 'action', x: '{p1}, donne une note sur 10 à la tenue de chacun. Ceux qui ont moins de 5 boivent {g1}.' },
      { t: 'action', x: '{p1}, décris {p2} en trois mots. S\'il ou elle n\'est pas d\'accord, tu bois {g2}.' },
      { t: 'defi', x: '{p1}, fais 10 pompes ou bois {g3}.' },
      { t: 'defi', x: '{p1}, chante le refrain d\'une chanson choisie par {p2}. Pas les paroles ? {g2}.' },
      { t: 'defi', x: '{p1}, tiens en équilibre sur une jambe jusqu\'à ton prochain tour. Tu poses le pied : {g2}.' },
      { t: 'defi', x: '{p1}, reste sans rire pendant que {p2} essaie de te faire craquer 30 secondes. Raté : {g2}.' },
      { t: 'regle', x: 'Le pouce : {p1} peut poser discrètement son pouce sur la table quand il veut. Le dernier à l\'imiter boit {g2}. Une fois seulement.', r: 'Le pouce de {p1} a expiré.' },
      { t: 'regle', x: 'Interdit de boire avec la main droite. Chaque faute : {g1} (de la main gauche).', r: 'Vous pouvez reboire de la main droite.' },
      { t: 'regle', x: '{p1} et {p2} sont jumeaux : quand l\'un boit, l\'autre boit aussi.', r: '{p1} et {p2} ne sont plus jumeaux.' },
      { t: 'regle', x: 'Avant de boire, il faut dire « santé » en regardant quelqu\'un dans les yeux. Oubli : {g1} de plus.', r: 'Plus besoin de dire santé.' },
      { t: 'regle', x: '{p1} devient le roi : tout le monde doit le vouvoyer. Faute : {g1}.', r: '{p1} n\'est plus roi, on peut le tutoyer.' },
      { t: 'regle', x: 'Interdit de jurer. Chaque gros mot : {g1}.', r: 'Les gros mots sont de nouveau autorisés.' },
      { t: 'jeu', x: 'Je n\'ai jamais en solo : {p1} dit un truc qu\'il n\'a jamais fait. Ceux qui l\'ont fait boivent {g1}.' },
      { t: 'jeu', x: '{p1} commence une histoire avec un mot. Chacun ajoute un mot en répétant toute la phrase. Celui qui se trompe boit {g2}.' },
      { t: 'jeu', x: 'Catégorie : excuses pour ne pas venir au travail. {p1} commence. Le premier qui sèche boit {g2}.' },
      { t: 'jeu', x: 'Le chiffre interdit : on compte à tour de rôle à partir de 1, mais on dit « Trinque » à la place des multiples de 7 et des nombres qui contiennent 7. {p1} commence. Erreur : {g2}.' },
      { t: 'duel', x: '{p1} contre {p2} : le premier à citer 5 films avec Leonardo DiCaprio gagne. Le perdant boit {g2}.' },
      { t: 'duel', x: '{p1} contre {p2} : bras de fer. Le perdant boit {g2}.' },
      { t: 'duel', x: '{p1} contre {p2} : celui qui a le moins de batterie boit {g2}.' },
      { t: 'verite', x: '{p1}, qui ici aurait le plus de chances avec toi ? Refuse et bois {g3}.' },
      { t: 'verite', x: '{p1}, quelle est la pire chose que tu aies faite en soirée ?' },
      { t: 'verite', x: '{p1}, qui dans ton répertoire tu bloquerais ce soir si tu pouvais ?' }
    ]
  },

  chaos: {
    vote: [
      'manger un insecte pour 50 €', 'se faire arrêter pour un truc débile', 'survivre à une apocalypse zombie',
      'mourir en premier dans un film d\'horreur', 'être secrètement un agent du FBI', 'parler à un pigeon en public',
      'faire un procès à sa voisine', 'devenir chef d\'une secte', 'se battre avec une oie', 'lancer une crypto ridicule',
      'pleurer en regardant une pub', 'se faire tatouer le prénom d\'un date de deux semaines'
    ],
    jamais: [
      'parlé à un animal comme à un humain', 'dansé seul devant un miroir', 'fait pipi dans une piscine',
      'léché une pile', 'chanté sous la douche à fond', 'mangé de la pâtée pour animaux', 'été coincé dans un ascenseur'
    ],
    pref: [
      ['avoir des mains à la place des pieds', 'des pieds à la place des mains'], ['crier chaque fois que tu éternues', 'éternuer chaque fois que tu cries'],
      ['te battre contre un cheval de la taille d\'un canard', '100 canards de la taille d\'un cheval'],
      ['parler uniquement en rimes', 'chanter tout ce que tu dis'], ['sentir l\'oignon pour toujours', 'n\'entendre que de l\'accordéon']
    ],
    cards: [
      { t: 'tous', x: 'Tout le monde se lève ! Le dernier debout… euh, le dernier assis boit {g2}. Asseyez-vous !' },
      { t: 'tous', x: 'Tout le monde crie le nom d\'un animal en même temps. Ceux qui ont crié le même boivent {g2}.' },
      { t: 'tous', x: 'Tout le monde fait une grimace. {p1} élit la pire : son auteur distribue {g3}.' },
      { t: 'tous', x: 'Le premier qui touche le sol avec la main distribue {g3}. Go !' },
      { t: 'tous', x: 'Changez tous de place d\'un cran vers la gauche. Le dernier installé boit {g2}.' },
      { t: 'action', x: '{p1}, parle comme un robot jusqu\'à ton prochain tour. Chaque oubli : {g1}.' },
      { t: 'action', x: '{p1}, fais la pub d\'un objet de la table pendant 30 secondes façon téléachat. Pas convaincant ? {g2}.' },
      { t: 'action', x: '{p1}, envoie « je sais ce que tu as fait » à la troisième personne de tes conversations. Refus : {g3}.' },
      { t: 'action', x: '{p1}, fais un défilé de mode jusqu\'au bout de la pièce. Tout le monde note sur 10. Moins de 6 : {g2}.' },
      { t: 'action', x: '{p1}, mets un glaçon dans ton t-shirt ou bois {g3}.' },
      { t: 'action', x: '{p1}, donne un surnom ridicule à {p2}. Tout le monde l\'appelle comme ça jusqu\'à la fin. Faute : {g1}.' },
      { t: 'action', x: '{p1}, raconte la dernière dispute que tu as eue, en version tragédie grecque.' },
      { t: 'defi', x: '{p1}, fais le bruit d\'un dauphin. Si personne ne rit, {p1} distribue {g3}. Sinon {g1}.' },
      { t: 'defi', x: '{p1}, mime ton métier ou tes études sans parler. Pas deviné en 30 s : {g2}.' },
      { t: 'defi', x: '{p1}, fais le tour de la table à cloche-pied ou bois {g2}.' },
      { t: 'defi', x: '{p1}, essaie de lécher ton coude. Échec garanti : {g1}. Réussite : distribue {g5}.' },
      { t: 'defi', x: '{p1} et {p2} : dansez un slow de 20 secondes sans musique, avec sérieux. Rire : {g2} chacun.' },
      { t: 'regle', x: 'Tout le monde parle avec un accent anglais. Faute : {g1}.', r: 'Fini l\'accent anglais, thank god.' },
      { t: 'regle', x: 'Avant de boire, tout le monde doit faire un bruit d\'animal. Oubli : {g1} de plus.', r: 'Plus de bruits d\'animaux avant de boire.' },
      { t: 'regle', x: '{p1} est un T-Rex : ses bras sont collés au corps jusqu\'à la fin de la règle. Faute : {g1}.', r: '{p1} retrouve ses bras.' },
      { t: 'regle', x: 'Interdit de montrer du doigt. Chaque faute : {g1}.', r: 'On peut de nouveau pointer du doigt.' },
      { t: 'regle', x: 'Quand {p1} dit « Tchin ! », tout le monde doit crier « Trinque ! ». Le dernier boit {g1}.', r: 'Fin du Tchin-Trinque.' },
      { t: 'regle', x: 'Chaque phrase doit finir par « mon capitaine ». Oubli : {g1}.', r: 'Repos, matelots : plus de « mon capitaine ».' },
      { t: 'jeu', x: 'Le roi du silence : le premier qui parle boit {g2}. {p1} donne le top départ… en silence.' },
      { t: 'jeu', x: 'Ni oui ni non express : {p2} bombarde {p1} de questions pendant 30 secondes. Si {p1} craque, {g2}. Sinon {p2} boit {g2}.' },
      { t: 'jeu', x: 'Le téléphone arabe : {p1} chuchote une phrase à son voisin, ça fait le tour. Phrase déformée ? {p1} choisit qui boit {g2}.' },
      { t: 'duel', x: '{p1} contre {p2} : le premier qui rit en se fixant boit {g2}.' },
      { t: 'duel', x: '{p1} contre {p2} : concours de beatbox de 15 secondes. La table vote, le perdant boit {g2}.' },
      { t: 'duel', x: '{p1} contre {p2} : qui tient le plus longtemps une note chantée ? Le perdant boit {g2}.' },
      { t: 'verite', x: '{p1}, quelle est la chose la plus bizarre que tu aies googlée ?' }
    ]
  },

  confess: {
    vote: [
      'avoir un secret énorme', 'avoir déjà menti à tout le monde ici', 'lire les messages des autres',
      'avoir déjà trompé quelqu\'un', 'cacher quelque chose à ses parents', 'regretter son dernier ex',
      'avoir le plus de body count', 'juger tout le monde en silence', 'avoir déjà dit « je t\'aime » sans le penser'
    ],
    jamais: [
      'trompé quelqu\'un', 'été trompé', 'dit « je t\'aime » sans le penser', 'regretté un plan d\'un soir',
      'stalké un ex pendant des heures', 'eu un crush sur un prof', 'été jaloux d\'un ami ici', 'parlé dans le dos de quelqu\'un ici',
      'pris quelque chose dans un magasin sans payer', 'écrit un message à un ex en étant bourré', 'eu peur d\'être amoureux',
      'fait semblant d\'aimer un cadeau', 'menti sur mon salaire', 'raté un examen en trichant', 'eu un date avec deux personnes la même semaine',
      'fait une recherche Google sur quelqu\'un de cette table'
    ],
    pref: [
      ['que ton ex lise ton journal intime', 'que tes parents le lisent'],
      ['savoir qui t\'a déjà trompé', 'ne jamais le savoir'], ['dire toutes tes pensées pendant une heure', 'ne plus parler pendant une semaine']
    ],
    cards: [
      { t: 'verite', x: '{p1}, quel est ton plus grand regret amoureux ? Refuse et bois {g3}.' },
      { t: 'verite', x: '{p1}, quelle est la chose que tu n\'as jamais dite à {p2} ?' },
      { t: 'verite', x: '{p1}, qui ici connaît le plus de secrets sur toi ?' },
      { t: 'verite', x: '{p1}, quel mensonge raconterais-tu encore aujourd\'hui ?' },
      { t: 'verite', x: '{p1}, ta première impression de {p2}, honnêtement ?' },
      { t: 'verite', x: '{p1}, la dernière fois que tu as pleuré, c\'était pour quoi ?' },
      { t: 'verite', x: '{p1}, quel est le pire date que tu aies eu, avec les détails ? Refuse : {g3}.' },
      { t: 'verite', x: '{p1}, si tu pouvais effacer un souvenir, lequel ?' },
      { t: 'verite', x: '{p1}, quelle est la chose la plus gênante que tes parents savent sur toi ?' },
      { t: 'verite', x: '{p1}, qui ici aimerais-tu mieux connaître et pourquoi ?' },
      { t: 'verite', x: '{p1}, quel est ton red flag à toi ?' },
      { t: 'verite', x: '{p1}, à quel âge ton premier baiser, et avec qui ? Refuse : {g2}.' },
      { t: 'verite', x: '{p1}, qu\'est-ce que tu as déjà fait pour attirer l\'attention de quelqu\'un ?' },
      { t: 'action', x: '{p1}, donne ton téléphone déverrouillé à {p2} pendant 20 secondes. Refus : {g4}.' },
      { t: 'action', x: '{p1}, dis à chaque joueur une qualité et un défaut. Défaut contesté : tu bois {g1}.' },
      { t: 'tous', x: 'Ceux qui ont déjà menti dans ce jeu boivent {g2}. Soyez honnêtes.' },
      { t: 'tous', x: 'Ceux qui ont encore le numéro d\'un ex boivent {g1}.' },
      { t: 'tous', x: 'Chacun dit qui il appellerait à 3 h du matin en cas de problème. Celui qui est cité le plus distribue {g3}.' },
      { t: 'jeu', x: 'Deux vérités, un mensonge : {p1} dit trois choses sur lui. Les autres votent le mensonge. Ceux qui se trompent boivent {g1}.' },
      { t: 'regle', x: 'Chaque fois que quelqu\'un refuse une vérité, il boit le double.', r: 'Les refus reviennent au tarif normal.' }
    ]
  },

  hot: {
    vote: [
      'avoir le plus d\'expérience', 'envoyer des nudes', 'faire le premier pas', 'avoir un fantasme bizarre',
      'avoir déjà fait ça dans un lieu public', 'être le meilleur embrasseur', 'draguer quelqu\'un ici ce soir',
      'avoir un plan d\'un soir cette semaine', 'avoir une appli de rencontre ouverte en ce moment'
    ],
    jamais: [
      'embrassé quelqu\'un du même sexe', 'eu un plan à trois', 'envoyé une photo osée', 'fait l\'amour dans une voiture',
      'eu un sex friend', 'été surpris en pleine action', 'eu un date Tinder le soir même', 'embrassé deux personnes la même soirée',
      'menti sur mon nombre de partenaires', 'fantasmé sur quelqu\'un de cette pièce', 'fait l\'amour en extérieur', 'utilisé des menottes'
    ],
    pref: [
      ['un date ultra romantique', 'un date ultra torride'], ['embrasser sans les mains', 'embrasser les yeux bandés'],
      ['être dominé', 'dominer'], ['le matin', 'le soir']
    ],
    cards: [
      { t: 'verite', x: '{p1}, ton fantasme le plus avouable ? Refuse et bois {g3}.' },
      { t: 'verite', x: '{p1}, l\'endroit le plus fou où tu l\'as fait ? Refuse : {g3}.' },
      { t: 'verite', x: '{p1}, qu\'est-ce qui te fait craquer instantanément chez quelqu\'un ?' },
      { t: 'verite', x: '{p1}, une note de 1 à 10 pour ta dernière fois ? Refuse : {g2}.' },
      { t: 'verite', x: '{p1}, avec qui ici tu passerais une nuit sur une île déserte ?' },
      { t: 'verite', x: '{p1}, quel est le truc qui t\'a le plus refroidi pendant un date ?' },
      { t: 'action', x: '{p1}, fais un bisou dans le cou de {p2} si les deux sont d\'accord. Sinon chacun boit {g2}.' },
      { t: 'action', x: '{p1}, chuchote quelque chose de coquin à l\'oreille de {p2}. Si {p2} rougit, {p2} boit {g2}.' },
      { t: 'action', x: '{p1}, fais un massage d\'épaules d\'une minute à {p2}, ou bois {g2}.' },
      { t: 'action', x: '{p1}, montre ta technique de drague sur {p2}. La table note sur 10. Moins de 5 : {g2}.' },
      { t: 'action', x: '{p1}, envoie un emoji 🔥 à ton dernier crush. Refus : {g3}.' },
      { t: 'action', x: '{p1}, assieds-toi sur les genoux de {p2} jusqu\'à ton prochain tour, si {p2} veut bien. Sinon {g2} chacun.' },
      { t: 'action', x: '{p1}, retire un vêtement (les accessoires comptent) ou bois {g3}.' },
      { t: 'defi', x: '{p1}, mange un bonbon ou une chips dans la main de {p2} sans les mains. Refus : {g2}.' },
      { t: 'defi', x: '{p1}, fais ton regard le plus séducteur à {p2} pendant 10 secondes. Tu ris : {g2}.' },
      { t: 'tous', x: 'Ceux qui ont déjà embrassé quelqu\'un dans cette pièce boivent {g2}.' },
      { t: 'tous', x: 'Ceux qui ont une appli de rencontre sur leur téléphone boivent {g1}.' },
      { t: 'tous', x: 'Ceux qui ont déjà dormi chez quelqu\'un le premier soir boivent {g2}.' },
      { t: 'regle', x: '{p1} et {p2} doivent se tenir la main jusqu\'à la fin de la règle. Lâcher : {g2}.', r: '{p1} et {p2} peuvent se lâcher la main.' },
      { t: 'regle', x: 'Chaque fois que quelqu\'un rougit, il boit {g1}. Les autres sont juges.', r: 'Fin de la règle du rougissement.' },
      { t: 'duel', x: '{p1} contre {p2} : qui a le plus beau sourire ? La table vote, le perdant boit {g2}.' },
      { t: 'verite', x: '{p1}, ton nombre de partenaires, chiffre exact ? Refuse : {g4}.' },
      { t: 'verite', x: '{p1}, ta position préférée ? Mime-la ou dis-la. Refuse : {g3}.' },
      { t: 'verite', x: '{p1}, la chose la plus osée que tu aies faite par message ? Refuse : {g3}.' },
      { t: 'verite', x: '{p1}, si tu devais coucher avec quelqu\'un ici, ce serait qui ? Refuse : {g4}.' },
      { t: 'verite', x: '{p1}, ton pire moment au lit ? Refuse : {g3}.' },
      { t: 'action', x: '{p1}, embrasse {p2} sur la bouche si vous êtes tous les deux partants. Sinon {g3} chacun.' },
      { t: 'action', x: '{p1}, fais un lap dance de 20 secondes à {p2}, s\'il ou elle accepte. Sinon {g3}.' },
      { t: 'action', x: '{p1}, laisse {p2} t\'écrire un message coquin à envoyer à la personne de son choix dans tes contacts. Refus : {g4}.' },
      { t: 'action', x: '{p1}, retire deux vêtements ou bois {g4}.' },
      { t: 'action', x: '{p1}, bande les yeux de {p2} et embrasse une partie de son corps (bras, cou, main…) : {p2} doit deviner laquelle. Refus : {g2} chacun.' },
      { t: 'action', x: '{p1}, montre la dernière conversation que tu as eue sur une appli de rencontre. Refus : {g4}.' },
      { t: 'defi', x: '{p1}, fais passer un glaçon de ta bouche à celle de {p2}, si les deux sont d\'accord. Sinon {g3} chacun.' },
      { t: 'defi', x: '{p1}, simule un orgasme pendant 10 secondes, avec conviction. Refus : {g3}.' },
      { t: 'regle', x: 'Strip-règle : chaque fois que quelqu\'un refuse un gage, il retire un vêtement en plus de boire. Accessoires autorisés.', r: 'Fin du strip : on se rhabille si on veut.' },
      { t: 'tous', x: 'Ceux qui ont déjà fait l\'amour ailleurs que dans un lit cette année boivent {g2}.' },
      { t: 'tous', x: 'Ceux qui ont déjà envoyé un nude boivent {g2}. Ceux qui en ont reçu un aussi.' }
    ]
  },

  hard: {
    vote: [
      'finir en garde à vue un jour', 'tromper son ou sa partenaire', 'coucher avec un ex ce mois-ci', 'avoir le téléphone le plus compromettant',
      'vendre un ami pour 10 000 €', 'avoir déjà couché avec quelqu\'un de cette table', 'mentir sous serment',
      'avoir le pire comportement bourré', 'finir seul à 50 ans', 'faire le plus de dégâts dans une coloc',
      'être viré pour un tweet', 'avoir une vie secrète'
    ],
    jamais: [
      'couché avec quelqu\'un dont je ne connaissais pas le prénom', 'trompé et jamais avoué', 'couché avec l\'ex d\'un ami',
      'été viré', 'conduit après avoir bu', 'volé quelque chose à un ami', 'été en garde à vue', 'payé pour un date',
      'fait un plan d\'un soir avec quelqu\'un de cette pièce', 'couché avec un collègue', 'dit du mal de quelqu\'un ici dans son dos cette semaine',
      'menti à mes parents sur un truc grave', 'fait un truc illégal en vacances', 'eu une relation avec quelqu\'un en couple'
    ],
    pref: [
      ['montrer ton historique Google à la table', 'laisser ta mère lire tes conversations'],
      ['coucher avec ton ex', 'coucher avec le pire ex de ton meilleur ami'], ['que tout le monde ici voie tes photos cachées', 'que ton boss voie tes conversations'],
      ['avouer ton pire secret à la table', 'boire 5 gorgées toutes les 10 minutes']
    ],
    cards: [
      { t: 'action', x: '{p1}, appelle ton ex en haut-parleur et demande « tu penses encore à moi ? ». Refus : {g5}.' },
      { t: 'action', x: '{p1}, donne ton téléphone déverrouillé à {p2} pendant une minute, il ou elle peut regarder ce qu\'il veut (sauf banque). Refus : {g5}.' },
      { t: 'action', x: '{p1}, {p2} écrit une story que tu publies telle quelle pendant 10 minutes. Refus : {g4}.' },
      { t: 'action', x: '{p1}, envoie « tu me manques » à la 5e personne de tes conversations. Pas d\'explication avant demain. Refus : {g4}.' },
      { t: 'action', x: '{p1}, montre tes 5 dernières recherches Google. Refus : {g4}.' },
      { t: 'action', x: '{p1}, laisse {p2} liker une vieille photo (2 ans et plus) de ton crush ou de ton ex. Refus : {g4}.' },
      { t: 'action', x: '{p1}, appelle un parent et dis-lui que tu as une grande nouvelle… puis raccroche. Refus : {g4}.' },
      { t: 'action', x: '{p1}, lis à voix haute ta dernière conversation avec ton crush. Refus : {g5}.' },
      { t: 'action', x: '{p1}, ouvre ta galerie photo : {p2} fait défiler au hasard et s\'arrête où il ou elle veut. Refus : {g5}.' },
      { t: 'action', x: '{p1}, classe tous les joueurs du plus attirant au moins attirant, à voix haute. Refus : {g4}.' },
      { t: 'action', x: '{p1}, dis à {p2} ce qui t\'agace le plus chez lui ou elle, sans adoucir. Refus : {g3}.' },
      { t: 'action', x: '{p1}, échange ton haut avec {p2} jusqu\'à la fin de la partie. Refus : {g3} chacun.' },
      { t: 'action', x: '{p1}, fais une déclaration d\'amour enflammée à {p2} pendant 30 secondes sans rire. Rire : {g3}.' },
      { t: 'action', x: '{p1}, mets ton téléphone au centre de la table : le prochain message reçu est lu à voix haute. Refus : {g4}.' },
      { t: 'defi', x: '{p1}, finis ton verre. Ou fais 20 pompes. À toi de voir.' },
      { t: 'defi', x: '{p1}, mange une cuillère du condiment le plus fort de la cuisine. Refus : {g4}.' },
      { t: 'defi', x: '{p1}, sors dans la rue et crie « JE SUIS CÉLIBATAIRE » (ou « JE SUIS EN COUPLE »). Refus : {g4}.' },
      { t: 'defi', x: '{p1}, laisse {p2} te dessiner une moustache au feutre (ou au rouge à lèvres). Refus : {g4}.' },
      { t: 'defi', x: '{p1}, fais un mélange de 3 boissons choisies par {p2} et bois une gorgée. Refus : {g4}.' },
      { t: 'verite', x: '{p1}, quelle est la pire chose que tu aies faite à quelqu\'un ici ? Refuse : {g5}.' },
      { t: 'verite', x: '{p1}, ton secret le plus lourd que personne ici ne connaît ? Refuse : {g5}.' },
      { t: 'verite', x: '{p1}, qui ici tu trouves le plus surcoté ? Refuse : {g4}.' },
      { t: 'verite', x: '{p1}, as-tu déjà trompé ? Raconte. Refuse : {g5}.' },
      { t: 'verite', x: '{p1}, qui ici tu ne supportes pas parfois, et pourquoi ? Refuse : {g4}.' },
      { t: 'verite', x: '{p1}, ta pire honte de soirée, en détail ? Refuse : {g4}.' },
      { t: 'tous', x: 'Le roi des refus : celui qui a refusé le plus de gages ce soir finit son verre.' },
      { t: 'tous', x: 'Tout le monde pose son téléphone déverrouillé au centre. Le premier qui le reprend boit {g5}.' },
      { t: 'tous', x: 'Ceux qui ont encore des photos d\'un ex sur leur téléphone boivent {g3}.' },
      { t: 'tous', x: 'Vote à l\'aveugle : chacun désigne en même temps la personne la plus hypocrite de la table. Le plus désigné boit {g4}.' },
      { t: 'regle', x: 'Téléphones face visible sur la table. Toute notification lue à voix haute par le voisin. Refus : {g3}.', r: 'Vous pouvez retourner vos téléphones.' },
      { t: 'regle', x: 'Chaque gorgée bue compte double. Courage.', r: 'Les gorgées reviennent au tarif normal.' },
      { t: 'regle', x: '{p1} est l\'esclave de {p2} : il ou elle obéit à ses ordres raisonnables. Refus : {g3}.', r: '{p1} est libéré de {p2}.' },
      { t: 'duel', x: '{p1} contre {p2} : la table vote pour savoir qui a le pire ex. Le perdant boit {g4}.' },
      { t: 'duel', x: '{p1} contre {p2} : celui qui a le plus de notifications non lues boit {g3} et montre l\'appli concernée.' },
      { t: 'jeu', x: 'Balance : {p1} raconte un secret sur {p2}. Si {p2} confirme, {p2} boit {g3}. S\'il ment ou refuse, {p1} boit {g3}.' }
    ]
  }
};
