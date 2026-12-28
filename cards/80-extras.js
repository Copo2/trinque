// Imposteur : paires de mots proches [mot des civils, mot de l'imposteur].
window.WORDS = [
  ['Pizza', 'Burger'], ['Plage', 'Piscine'], ['Chat', 'Chien'], ['Bière', 'Cidre'], ['Vin rouge', 'Rosé'], ['Paris', 'Londres'],
  ['Ski', 'Snowboard'], ['Netflix', 'YouTube'], ['Instagram', 'TikTok'], ['Café', 'Thé'], ['Avion', 'Train'], ['Mariage', 'Anniversaire'],
  ['Guitare', 'Piano'], ['Football', 'Rugby'], ['Lion', 'Tigre'], ['Croissant', 'Pain au chocolat'], ['Sushi', 'Ramen'], ['Mojito', 'Caïpirinha'],
  ['Boîte de nuit', 'Bar'], ['Tinder', 'Bumble'], ['Harry Potter', 'Le Seigneur des anneaux'], ['Batman', 'Spider-Man'], ['Camping', 'Hôtel'],
  ['Fourchette', 'Cuillère'], ['Montagne', 'Colline'], ['Pluie', 'Neige'], ['Vampire', 'Zombie'], ['Docteur', 'Infirmier'], ['Pompier', 'Policier'],
  ['Champagne', 'Prosecco'], ['Vodka', 'Gin'], ['Tequila', 'Rhum'], ['Raclette', 'Fondue'], ['Crêpe', 'Gaufre'], ['Kebab', 'Tacos'],
  ['Moto', 'Scooter'], ['Lunettes', 'Lentilles'], ['Douche', 'Bain'], ['Réveil', 'Alarme'], ['Ex', 'Crush'], ['Premier date', 'Premier baiser'],
  ['Mer', 'Océan'], ['Soleil', 'Lune'], ['Ordinateur', 'Tablette'], ['Hamster', 'Lapin'], ['Pirate', 'Viking'], ['Sorcière', 'Fée'],
  ['Karaoké', 'Blind test'], ['Barbecue', 'Pique-nique'], ['Tatouage', 'Piercing'], ['Licorne', 'Dragon'], ['Mamie', 'Papi'], ['Prof', 'Directeur'],
  ['Cinéma', 'Théâtre'], ['Festival', 'Concert'], ['Saint-Valentin', 'Noël'], ['Halloween', 'Carnaval'], ['Requin', 'Dauphin'], ['Gâteau', 'Tarte'],
  ['Chocolat', 'Caramel'], ['Fraise', 'Framboise'], ['Banane', 'Mangue'], ['Fromage', 'Beurre'], ['Lit', 'Canapé'], ['Brosse à dents', 'Peigne'],
  ['Parfum', 'Déodorant'], ['Basket', 'Tennis'], ['Golf', 'Mini-golf'], ['Bowling', 'Billard'], ['Uber', 'Taxi'], ['Métro', 'Bus'],
  ['Selfie', 'Photo de groupe'], ['Story', 'Post'], ['Sieste', 'Grasse matinée'], ['Gueule de bois', 'Fatigue'], ['Apéro', 'Brunch'], ['Shot', 'Cocktail'],
  ['Strip-tease', 'Lap dance'], ['Plan d\'un soir', 'Sex friend'], ['Menottes', 'Bandeau'], ['Jacuzzi', 'Sauna'], ['Bisou', 'Câlin'], ['Massage', 'Chatouilles']
];

// Cocktails : recettes simples pour la soirée.
window.COCKTAILS = [
  { n: 'Mojito', i: '5 cl de rhum blanc, 1/2 citron vert, 8 feuilles de menthe, 2 c. à café de sucre, eau gazeuse, glace pilée', s: 'Écraser doucement menthe, citron et sucre. Ajouter glace et rhum, compléter d\'eau gazeuse.' },
  { n: 'Spritz', i: '6 cl de prosecco, 4 cl d\'Apérol, 2 cl d\'eau gazeuse, une rondelle d\'orange', s: 'Dans un grand verre à vin rempli de glace : prosecco, Apérol, eau gazeuse. Orange pour finir.' },
  { n: 'Moscow Mule', i: '5 cl de vodka, 1 cl de jus de citron vert, 12 cl de ginger beer', s: 'Sur glace, dans une tasse en cuivre si tu en as. Mélanger doucement.' },
  { n: 'Margarita', i: '5 cl de tequila, 3 cl de triple sec, 2 cl de jus de citron vert, sel', s: 'Givrer le bord du verre de sel. Secouer le reste avec de la glace, filtrer.' },
  { n: 'Caïpirinha', i: '5 cl de cachaça, 1 citron vert, 2 c. à café de sucre de canne, glace pilée', s: 'Couper le citron en quartiers, écraser avec le sucre, ajouter glace et cachaça.' },
  { n: 'Piña Colada', i: '4 cl de rhum blanc, 12 cl de jus d\'ananas, 4 cl de crème de coco', s: 'Mixer avec de la glace jusqu\'à ce que ce soit onctueux.' },
  { n: 'Gin Tonic', i: '5 cl de gin, 15 cl de tonic, concombre ou citron', s: 'Beaucoup de glace, le gin, puis le tonic versé doucement. Garnir.' },
  { n: 'Cuba Libre', i: '5 cl de rhum, 12 cl de cola, 1/2 citron vert', s: 'Presser le citron sur la glace, ajouter rhum et cola.' },
  { n: 'Sex on the Beach', i: '4 cl de vodka, 2 cl de liqueur de pêche, 4 cl de jus d\'orange, 4 cl de jus de cranberry', s: 'Secouer avec de la glace, servir dans un grand verre.' },
  { n: 'Tequila Sunrise', i: '5 cl de tequila, 10 cl de jus d\'orange, 1,5 cl de sirop de grenadine', s: 'Tequila et orange sur glace, puis verser la grenadine doucement pour l\'effet lever de soleil.' },
  { n: 'Cosmopolitan', i: '4 cl de vodka citron, 1,5 cl de triple sec, 3 cl de jus de cranberry, 1 cl de citron vert', s: 'Secouer avec de la glace, filtrer dans un verre à cocktail.' },
  { n: 'Long Island Iced Tea', i: '1,5 cl de vodka, gin, rhum, tequila et triple sec, 2,5 cl de citron, cola', s: 'Tout sur glace sauf le cola, puis un trait de cola. Très fort : un seul suffit.' },
  { n: 'Hugo', i: '10 cl de prosecco, 2 cl de sirop de sureau, menthe, eau gazeuse, citron vert', s: 'Menthe et sirop dans le verre, glace, prosecco et eau gazeuse.' },
  { n: 'Punch maison', i: '1 l de jus multifruits, 30 cl de rhum ambré, 1 citron vert, cannelle, sucre de canne', s: 'Mélanger la veille, laisser au frais. Servir avec des fruits coupés.' },
  { n: 'Sangria', i: '1 bouteille de vin rouge, 10 cl de jus d\'orange, 5 cl de brandy, fruits, cannelle, 50 g de sucre', s: 'Tout mélanger, laisser reposer au frais au moins 2 heures.' },
  { n: 'Ti-punch', i: '5 cl de rhum agricole, 1 c. à café de sucre de canne, un quartier de citron vert', s: 'Presser le citron, ajouter le sucre, puis le rhum. Pas de glace pour les puristes.' },
  { n: 'Virgin Mojito (sans alcool)', i: '1/2 citron vert, menthe, 2 c. à café de sucre, eau gazeuse, glace', s: 'Comme un mojito, sans le rhum. Parfait entre deux tours.' },
  { n: 'Cendrillon (sans alcool)', i: '5 cl de jus d\'orange, 5 cl de jus d\'ananas, 2 cl de citron, 1 cl de grenadine', s: 'Secouer avec de la glace. Le cocktail des capitaines de soirée.' }
];
