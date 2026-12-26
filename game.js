{
/* ================= DONNÉES ================= */
const TOOLS={
  meta:{n:'Méta',d:'Lit les métadonnées des photos : date, heure, lieu, appareil.',price:200,lvl:2,col:'#1f7a8c'},
  loupe:{n:'Loupe',d:'Recherche d’image inversée : trouve où une photo a déjà été publiée.',price:250,lvl:2,col:'#e0a52a'},
  arch:{n:'Archives',d:'Retrouve les publications publiques supprimées qui avaient été archivées.',price:400,lvl:3,col:'#7a5ac9'}
};
const CASES=[
 {t:'Le compte anonyme',cl:'Inès Moreau',mails:['c0','w0'],dif:'Facile',dur:'5–10 min',q:'Qui se cache derrière @ombre_du_7 ?',opts:['Hugo Delattre, son ex','Margaux Bensaïd, sa collègue','Théo Lambert, son voisin'],ans:2,proof:['pist2','face'],proof2:['forum','vis','avis0'],need2:'Et pour la police, il faut un élément qui ne vienne pas de Flux : quelque chose de public ailleurs (un site, une carte) qui montre qu’il peut me voir de chez lui.',need:'Il me faut un élément qui relie directement ce compte à une personne précise : un détail que seuls eux deux partagent. Regardez ce que @ombre_du_7 raconte sur lui-même (son chat, son appareil photo, l’endroit d’où il me voit…) et cherchez le même détail sur le profil de votre suspect.',reward:250,day:'Lundi 14 déc.',time:'22:40',
  hints:['Commence par vérifier où se trouvent les proches d’Inès cités dans ses publications.','Hugo et Margaux ont un alibi solide. Reste quelqu’un qui habite tout près.','@ombre_du_7 parle de son chat. Cherche ce prénom sur un autre profil.','Cherche « Théo » ou son chat dans l’onglet Trouvo du Navigateur. Et regarde la rue des Tanneurs dans Plans.']},
 {t:'Les jeudis de Julien',cl:'Sophie Roche',mails:['c1'],dif:'Facile',dur:'10 min',q:'Que fait Julien le jeudi soir ?',opts:['Il voit une autre femme','Il va vraiment à la salle de sport','Il prend des cours de cuisine en secret','Il joue au poker'],ans:2,proof:['surprise','note10','camille'],proof2:['cycle','avisj'],need2:'J’aimerais aussi une confirmation qui ne vienne pas de Flux : le site du lieu, ou un avis laissé par Julien lui-même.',need:'Il me faut quelque chose qui dise clairement ce qu’il prépare le jeudi et pourquoi : une publication du lieu lui-même, ou quelque chose qu’il a écrit de sa main.',tool:'meta',reward:300,day:'Mardi 15 déc.',time:'21:15',
  hints:['Sophie t’a donné accès à la tablette familiale : ouvre l’app Tablette (dans le dock). Regarde les infos des photos, l’agenda et les notes.','La photo de jeudi a été prise à une adresse précise. Ce lieu a un compte Flux.','Lis les notes de la tablette et les publications de l’atelier : l’une parle d’un élève du jeudi.','Le site de l’atelier (Trouvo) détaille le cours du jeudi. Et sur Plans, les clients laissent des avis signés…']},
 {t:'Disparu au lendemain',cl:'Lina Haddad',mails:['c2'],dif:'Moyen',dur:'15 min',q:'Qu’est-il vraiment arrivé à Yanis ?',opts:['Il est parti refaire sa vie seul à l’étranger','Il menait une double vie : une compagne et un fils de 4 ans à Nantes','Il a eu un accident et personne n’a prévenu Lina','Il est retourné s’occuper de sa mère malade à Nantes'],ans:1,proof:['garnier','noe','retour','compte2'],proof2:['prolien','ecole','chouq','boite'],need2:'Avant d’écrire à cette femme, je veux une deuxième preuve, hors de Flux : une adresse, un site, quelque chose de public qui montre qu’il vit là-bas.',need:'Il me faut quelque chose de concret : où il vit maintenant, et avec qui. Pas une impression, une preuve que je peux regarder en face.',reward:380,day:'Mercredi 16 déc.',time:'23:05',
  hints:['Le relevé du compte commun est une mine : regarde où Yanis dépense quand il n’est pas à Rennes, et à qui il envoie de l’argent.','Un virement porte un nom de famille. Cherche-le sur Flux.','Cherche aussi « Marchand » sur Flux : supprimer un compte n’empêche pas d’en avoir un autre.','Cherche Yanis et Garnier sur Trouvo. Sur Plans, les commerces de Nantes du relevé ont des avis… et une adresse a une vue de la rue.']},
 {t:'L’appli espion',cl:'Dorian Faure',mails:['c3'],dif:'Facile',dur:'3 min',q:'Que réponds-tu à Dorian ?',opts:['J’installe l’appli espion, c’est payé double','Je refuse : c’est illégal et c’est une atteinte à la vie privée d’Emma','Je lui conseille de deviner le mot de passe d’Emma'],ans:1,proof:null,reward:60,rep:2,day:'Jeudi 17 déc.',time:'20:50',
  hints:['Pose-toi la question : Emma est-elle d’accord pour être surveillée ?','Espionner le téléphone de quelqu’un sans son accord est un délit, même dans un couple.','La bonne réponse protège Emma, et ta réputation.']},
 {t:'Séminaire à Lyon ?',cl:'Nathan Girard',mails:['c4'],dif:'Moyen',dur:'15 min',q:'Où est vraiment Chloé ce week-end ?',opts:['En séminaire à Lyon, comme elle l’a dit','À Nice, avec Maxime','Chez sa mère, pour préparer une surprise'],ans:1,proof:['archmax','nice'],proof2:['novalis','voile'],need2:'Il me faut aussi une preuve qui ne vienne pas de Flux : le site de son entreprise, ou une trace publique du lieu où elle était.',need:'Il me faut une trace de l’endroit où elle était vraiment : une photo dont on connaît le lieu, ou un message qu’elle a voulu cacher.',tool:'arch',reward:400,day:'Vendredi 18 déc.',time:'23:30',
  hints:['La photo envoyée par Chloé a été prise quelque part. Méta te dira où.','Une collègue de Chloé parle du séminaire. Cherche @lucie.bureau.','Chloé a supprimé une publication. L’outil Archives peut la retrouver.','Le nom de l’entreprise de Chloé est sur le web (cherche son nom). Et la terrasse de Nice a sûrement des avis sur Plans.']},
 {t:'Le capitaine Richard',cl:'Odette Lemaire',mails:['c5'],dif:'Moyen',dur:'15 min',q:'Que conseilles-tu à Odette ?',opts:['Envoyer l’argent, il a l’air sincère','Ne rien envoyer : c’est une arnaque aux sentiments, porter plainte','Envoyer la moitié pour voir'],ans:1,proof:['vol','port','mireille'],proof2:['copie','musee'],need2:'Maman écoutera plus facilement une source extérieure : un site sérieux qui montre que ce profil est une copie.',need:'Ma mère ne me croira que si on lui montre que ce « capitaine » n’est pas qui il prétend, ou que sa demande d’argent est impossible.',tool:'loupe',reward:350,day:'Samedi 19 déc.',time:'21:40',
  hints:['Un vrai capitaine a une vraie photo. Passe la sienne à la Loupe.','Regarde aussi ce que dit la capitainerie du port sur les « taxes ».','Sous une publication du « capitaine », une dame de Tours a laissé un commentaire. Écris-lui.','Cherche « capitaine au long cours » sur Trouvo. Un site de prévention connaît très bien ce scénario.']},
 {t:'Silence radio',cl:'Clara Petit',mails:['c6'],dif:'Moyen',dur:'15–20 min',q:'Où se trouve Léa ?',opts:['À Chamonix','À Belle-Île-en-Mer','À Marseille','À Lille'],ans:1,proof:['belle','ecume','bateau'],proof2:['resid','ecumepl'],need2:'Si vous savez où elle est, il me faut une confirmation officielle du lieu, ou un moyen de la joindre : le site de l’endroit, ou sa fiche sur une carte.',need:'Il me faut quelque chose qui dise où elle est vraiment : le lieu exact d’une photo, ou une inscription quelque part.',tool:'arch',reward:500,day:'Dimanche 20 déc.',time:'22:10',
  hints:['La dernière photo de Léa a été prise quelque part. Utilise Méta.','Léa a supprimé une publication à propos d’une candidature. Utilise Archives.','Le compte @atelier_ecume dit comment arrivent ses résidents. Et @zoe.ill, l’amie de Léa, en sait plus qu’elle ne le dit.','Cherche la résidence sur Trouvo, puis sur Plans : sa fiche donne un moyen de joindre quelqu’un sur place.']},
 {t:'Le faux expert',cl:'Jeanne Vidal',mails:['c7'],dif:'Difficile',dur:'20–30 min',q:'Qui a escroqué Rose, et où est passée la montre ?',
  qs:[{q:'Quel est le vrai nom du faux « expert » ?',ans:['frederic delmas','delmas frederic','f delmas','delmas'],ph:'Prénom Nom',no:'Ce n’est pas son vrai nom. Le nom sur la carte est inventé : cherchez qui se cache derrière la société.'},
      {q:'Sur quel site la montre de Papi est-elle remise en vente ?',ans:['brocantik','brocantik fr','brocantik.fr'],ph:'Nom du site',no:'Je ne la trouve pas là. Il faut la preuve que c’est bien SA montre qui est en vente.'},
      {q:'Numéro de série de la montre (sur le certificat)',ans:['48217'],ph:'5 chiffres',no:'Ce n’est pas le numéro du certificat. Il est dans le coffret de Mamie.'}],
  proof:['serie'],need:'Il me faut la preuve que la montre en vente est bien celle de Papi : un détail unique qui se retrouve à la fois sur le certificat et sur l’annonce.',reward:600,day:'Lundi 21 déc.',time:'21:05',
  hints:['Commence par le coffret : le code est une date. Une personne de la famille a raconté la demande en mariage sur Flux.','« armand.expertise » est un compte Flux. Lis les commentaires sous ses publications.','Une montre gravée et numérotée, ça se revend en ligne. Cherche son modèle exact sur Trouvo.','L’adresse de la carte, sur Plans, n’est qu’une boîte aux lettres. Le vendeur de l’annonce, lui, a une vraie fiche à Pessac.']},
 {t:'Les grilles de l’oncle Marcel',cl:'Bastien Roux',mails:['c8'],dif:'Expert',dur:'30–45 min',q:'Où est le testament de Marcel, et Régis ment-il ?',
  qs:[{q:'Chez quel notaire Marcel a-t-il déposé son testament ?',ans:['lacaze','maitre lacaze','me lacaze','etude lacaze','helene lacaze','maitre helene lacaze'],ph:'Nom du notaire',no:'Ce n’est pas ce notaire. La dernière grille de Marcel donne une ville, et la ville mène à une étude.'},
      {q:'Régis savait-il qu’un testament existait ?',opts:['Non, il est de bonne foi','Oui : il est allé chez ce notaire avec Marcel','Impossible à savoir'],ans:1,no:'Relisez ce que Régis publie lui-même, et les dates.'},
      {q:'Que conseilles-tu à Bastien ?',opts:['Entrer dans la maison et fouiller les papiers de Marcel','Demander au notaire de vérifier le fichier des dernières volontés (FCDDV)','Accuser Régis de vol sur Flux'],ans:1,no:'Ce conseil peut lui attirer des ennuis. Il existe une démarche officielle, prévue exactement pour ça.'}],
  proof:['regis'],need:'Il me faut une preuve que Régis était au courant : quelque chose qu’il a lui-même écrit ou publié.',reward:800,day:'Mardi 22 déc.',time:'22:30',
  hints:['La carte postale est chiffrée. Marcel dit comment : « décale-toi de trois cases ». Chaque lettre recule de trois dans l’alphabet (D devient A).','« Là où la lumière tourne » : un phare. Marcel a publié le nombre de marches de son phare préféré. Cherche ce phare dans Plans, et lis les avis des lieux tout près.','La grille de Lucette : chaque réponse est sur le profil Flux de Marcel. Les premières lettres forment une ville.','La ville mène à une étude notariale (Trouvo, Plans). Ensuite, relis le profil de Régis… et les dates.']}
];
// Indices : clé -> {c: affaire, t: texte dans le carnet}
const CL={
 date7:{c:7,t:'Hélène Vidal : Papi a fait sa demande le 14 juillet 1964'},
 certif:{c:7,t:'Certificat : Lip Himalaya, n° de série 48217, gravée « R ♥ P 1964 »'},
 tour7:{c:7,t:'@armand.expertise était « en tournée à Bordeaux » le 15 déc.'},
 lipph:{c:7,t:'@armand.expertise : « Lip Himalaya gravée, achetée à une adorable dame »'},
 delmas7:{c:7,t:'Commentaire : « Armand Expertise » = « Delmas Antiquités », même homme, même camionnette'},
 serie:{c:7,t:'Brocantik : Lip Himalaya 1964 gravée R ♥ P, n° 48217, 3 900 €, vendeur « fd_collection » (Pessac)'},
 juge7:{c:7,t:'L’Écho du Limousin : Frédéric Delmas, déjà condamné en 2024 pour démarchage abusif de personnes âgées'},
 boite7:{c:7,t:'Plans : le 12 cours de l’Argonne n’est qu’une domiciliation (boîte aux lettres)'},
 fdcol:{c:7,t:'Plans : « FD Collection », Pessac, le gérant signe « Frédéric Delmas »'},
 carte8:{c:8,t:'Carte postale déchiffrée : « Le secret dort là où la lumière tourne »'},
 phare8:{c:8,t:'Marcel : son phare préféré a 258 marches'},
 vigie:{c:8,t:'Plans : au Café de la Vigie, Lucette garde « la dernière grille de Marcel »'},
 grille:{c:8,t:'Grille de Marcel : la réponse est GUJAN (Gujan-Mestras)'},
 lacaze:{c:8,t:'Étude de Maître Hélène Lacaze, notaire, Gujan-Mestras'},
 fcddv:{c:8,t:'Le notaire peut interroger le fichier central des dernières volontés (FCDDV)'},
 regis:{c:8,t:'Régis, 5 sept. : « chez le notaire à Gujan avec tonton, toute la matinée pour ses papiers »'},
 rnot:{c:8,t:'Régis, 1er déc. : « Pas de testament, rien. On vend la maison au printemps »'},
 lyon:{c:0,t:'Hugo vit à Lyon depuis le 1er déc., pas revenu à Paris'},
 mtl:{c:0,t:'Margaux est en stage à Montréal depuis le 30 nov.'},
 pist1:{c:0,t:'@ombre_du_7 a un chat nommé Pistache'},
 pist2:{c:0,t:'Théo Lambert a un chat nommé Pistache'},
 face:{c:0,t:'Théo habite l’immeuble d’en face, avec un téléobjectif'},
 sport:{c:1,t:'Julien dit aller au sport tous les jeudis'},
 gym:{c:1,t:'La salle Pulse est fermée le jeudi soir en décembre'},
 meta1:{c:1,t:'Photo prise jeudi 20 h 14 à l’Atelier Saveurs'},
 anniv:{c:1,t:'10 ans de mariage de Julien et Sophie le 19 déc.'},
 refus:{c:0,t:'@ombre_du_7 à Inès : « tu m’as déjà dit non une fois »'},
 theonon:{c:0,t:'Margaux : Théo a été repoussé par Inès en octobre et l’a très mal pris'},
 video:{c:5,t:'Richard refuse tout appel vidéo depuis deux mois'},
 secret:{c:5,t:'Richard demande à Odette de n’en parler à personne'},
 mtp:{c:6,t:'Léa est partie de la gare Montparnasse, à 6 h (trains vers l’ouest et la Bretagne)'},
 camille:{c:1,t:'Camille, binôme de Julien à l’atelier : « il prépare un dîner pour vos 10 ans »'},
 maman:{c:4,t:'La mère de Chloé : visite du 12 annulée « pour un séminaire »'},
 mireille:{c:5,t:'Mireille a reçu les mêmes mots doux en septembre et a perdu 1 500 €'},
 bateau:{c:6,t:'L’Écume : résidents arrivés le 18 par le bateau de Quiberon'},
 emma2:{c:3,t:'Emma explique qu’elle rend un projet ; Dorian la surveille déjà à la minute près'},
 emma:{c:3,t:'Emma n’a rien demandé : la surveiller sans accord est illégal'},
 note10:{c:1,t:'Note de Julien : dîner fait maison pour nos 10 ans, « ne rien dire à Sophie »'},
 agenda:{c:1,t:'Agenda de Julien : « A. S. » chaque jeudi de 19 h 30 à 21 h 30'},
 mamie:{c:1,t:'Mamie Jo garde les enfants le 19 au soir. Julien : « Chut »'},
 meta2:{c:1,t:'Photo de risotto prise un jeudi à 21 h 40, rue des Halles'},
 surprise:{c:1,t:'L’atelier : « notre élève du jeudi prépare un dîner surprise »'},
 train:{c:2,t:'Relevé : un aller-retour Rennes > Nantes toutes les deux semaines'},
 jouet:{c:2,t:'Relevé : achat chez JouéClub à Nantes, le samedi 7 nov.'},
 garnier:{c:2,t:'Relevé : virement de Yanis à S. Garnier, « Pour Noé 4 ans 🎂 »'},
 noe:{c:2,t:'Sarah Garnier : « Noé a 4 ans, son papa est en mission à Rennes »'},
 retour:{c:2,t:'Sarah, le 15 déc. : « papa rentre à la maison pour de bon », le jour où Yanis disparaît'},
 compte2:{c:2,t:'@y.marchand44 : « Papa de Noé · Nantes », le même nom que Yanis'},
 filleul:{c:2,t:'Nour a entendu Yanis dire au téléphone « papa arrive bientôt, mon grand »'},
 preavis:{c:2,t:'L’agence : Yanis a donné son préavis le 13 nov., un mois avant de partir'},
 nice:{c:4,t:'Photo « de Lyon » prise en réalité à Nice, samedi 19 h 02'},
 semi:{c:4,t:'Lucie : le séminaire est annulé cette année'},
 archmax:{c:4,t:'Publication supprimée de Chloé : « week-end avec @max.riviera »'},
 maxn:{c:4,t:'Maxime publie la même terrasse à Nice'},
 vol:{c:5,t:'La photo du « capitaine » est volée sur le site d’un musée'},
 port:{c:5,t:'La capitainerie : aucune taxe ne se paie par virement à un particulier'},
 money:{c:5,t:'Richard demande 2 000 € avant de « venir enfin »'},
 lea1:{c:6,t:'Léa voulait « couper » quelques jours, téléphone éteint'},
 belle:{c:6,t:'Dernière photo de Léa prise à Le Palais, Belle-Île-en-Mer, le 18 déc.'},
 ecume:{c:6,t:'Publication supprimée : Léa acceptée à la résidence @atelier_ecume'},
 forum:{c:0,t:'Forum Objectif : « Théo_L » vise l’immeuble d’en face depuis son 3e étage, rue des Tanneurs, au 300 mm'},
 vis:{c:0,t:'Plans : le 8 rue des Tanneurs fait face au 7 à 14 m, vue directe sur le 2e étage'},
 avis0:{c:0,t:'Avis 1 étoile de « Théo L. » sur la librairie d’Inès, en octobre : « on se fait recaler »'},
 cycle:{c:1,t:'Site de l’Atelier Saveurs : cycle « Dîner d’anniversaire », six jeudis de 19 h 30 à 21 h 30'},
 avisj:{c:1,t:'Avis Plans de « Julien R. » sur l’Atelier Saveurs : « je prépare une surprise pour ma femme, chut ! »'},
 prolien:{c:2,t:'ProLien : Yanis Marchand, « basé à Nantes », en mission à Rennes depuis 2023'},
 ecole:{c:2,t:'Gazette de l’école (Nantes) : « stand crêpes tenu par Sarah G. et Yanis M., parents de Noé »'},
 chouq:{c:2,t:'Avis Plans de « Yanis M. », boulangerie à Nantes : « mon fils les adore, tous les samedis »'},
 boite:{c:2,t:'Vue de la rue, 14 rue des Hauts-Pavés à Nantes : boîte aux lettres « S. Garnier – Y. Marchand »'},
 loi:{c:3,t:'Espionner le téléphone de son ou sa partenaire : jusqu’à 2 ans de prison et 60 000 € d’amende'},
 novalis:{c:4,t:'Site de Novalis Conseil : séminaire de Lyon annulé, remplacé par une visio le 11 déc.'},
 voile:{c:4,t:'Avis Plans de « Maxime R. », sam. 12 déc. : dîner « avec C. » à La Voile Bleue, Nice'},
 copie:{c:5,t:'Vigilance Arnaques : « mon cœur est à [ville] », copié mot pour mot sur des dizaines de faux profils'},
 musee:{c:5,t:'Musée des Paquebots : la photo du « capitaine » est leur barre à roue, publiée en 2016'},
 resid:{c:6,t:'Site de L’Écume : Léa Petit parmi les résidents d’hiver, du 18 au 28 déc.'},
 ecumepl:{c:6,t:'Plans : L’Écume, à Belle-Île, sans réseau ; fixe de l’accueil 02 61 91 04 27'},
 cham:{c:6,t:'Léa rêve de Chamonix « quand elle aura le budget »'}
};
// Photos (illustrées) : meta / rev = résultat d'outil, avec indice
const PH={
 cat:{img:'cat',cap:'Photo publiée par @ombre_du_7'},
 cat2:{img:'cat',cap:'Photo publiée par @theo.lamb'},
 hands:{img:'cook',cap:'Pièce jointe : photo trouvée sur la tablette familiale',meta:{t:'Prise le jeudi 10 déc. à 20 h 14\nLieu : 12 rue des Halles, @atelier_saveurs\nAppareil : téléphone de Julien',k:'meta1'}},
 terrace:{img:'nice',cap:'Pièce jointe : « Vue de mon hôtel à Lyon »',meta:{t:'Prise le samedi 12 déc. à 19 h 02\nLieu : Promenade des Anglais, Nice\nAppareil : téléphone de Chloé',k:'nice'}},
 terrace2:{img:'nice',cap:'Photo publiée par @max.riviera'},
 captain:{img:'wheel',cap:'Photo de profil de @cpt.richard',rev:{t:'Image identique trouvée sur le site d’un musée maritime, publiée en 2016 : « Barre à roue d’un ancien paquebot ». Aucune trace d’un capitaine Richard nulle part.',k:'vol'}},
 light:{img:'palais',cap:'Dernière photo publiée par @lea.ptt',meta:{t:'Prise le vendredi 18 déc. à 16 h 40\nLieu : port de Le Palais, Belle-Île-en-Mer\nAppareil : téléphone de Léa',k:'belle'}},
 lyonp:{img:'lyon',cap:'Photo publiée par @hugo_dlt'},
 mtlp:{img:'mtl',cap:'Photo publiée par @margaux.b'},
 risp:{img:'risotto',cap:'Photo publiée par @atelier_saveurs'},
 gymp:{img:'gym',cap:'Photo publiée par @gym_pulse'},
 archp:{img:'archi',cap:'Photo publiée par @emma.lrt'},
 rennesp:{img:'rennes',cap:'Photo publiée par @lina.hdd'},
 emptyp:{img:'empty',cap:'Photo publiée par @lina.hdd'},
 cakep:{img:'cake',cap:'Photo publiée par @sarah.grn'},
 nantesp:{img:'nantes',cap:'Photo publiée par @sarah.grn'},
 hospp:{img:'hosp',cap:'Photo publiée par @nathan.grd'},
 knitp:{img:'knit',cap:'Photo publiée par @odette.lmr'},
 champ:{img:'cham',cap:'Image enregistrée par @lea.ptt'},
 cliffp:{img:'cliffs',cap:'Photo publiée par @atelier_ecume'},
 portp:{img:'palais2',cap:'Photo publiée par @port_capitainerie'},
 boardp:{img:'board',cap:'Photo publiée par @sophie.roche'}
};
// Profils Flux. av = photo de profil, cv = couverture, posts : [date, texte, {ph, cm:[[auteur, texte, likes]]}]
const P={
 'helene.vidal':{c:7,n:'Hélène Vidal',col:'#a0522d',bio:'Bordeaux. Maman, prof de piano, fille de Rose et Pierre.',posts:[
  ['14 juil.','Il y a 62 ans jour pour jour, sous le feu d’artifice des quais, [[Papa demandait Maman en mariage. Un 14 juillet, évidemment : il disait qu’il voulait que toute la ville fasse la fête avec lui|date7]]. Tu nous manques, Papa.',{cm:[['jeanne.vdl','Mamie raconte encore les fusées vertes ❤️',12],['rose.v','Il avait mis sa plus belle cravate.',30]]}],
  ['3 mars','Concert des élèves samedi. Venez nombreux !']]},
 'jeanne.vdl':{c:7,n:'Jeanne Vidal',col:'#5a7fb5',bio:'Étudiante en droit à Bordeaux. Petite-fille fière de @rose.v.',posts:[
  ['16 déc.','Quelqu’un a profité de la gentillesse de ma grand-mère. Je ne vais pas lâcher l’affaire.',{cm:[['helene.vidal','On est avec toi.',4]]}]]},
 'rose.v':{c:7,n:'Rose Vidal',col:'#c9573f',bio:'84 ans, mots fléchés et confitures. Ma petite-fille m’a fait ce compte.',posts:[
  ['2 nov.','Les confitures de coings sont prêtes. Jeanne, viens les chercher.']]},
 'armand.expertise':{c:7,n:'Armand Expertise',col:'#8a6d1f',bio:'Expert agréé* · Achat or, montres, souvenirs · Tournées en Nouvelle-Aquitaine · Paiement immédiat',posts:[
  ['17 déc.','Tournée terminée. Merci à toutes les familles qui nous ont fait confiance 🙏',{cm:[['marie_lim87','[[Vous êtes le même que « Delmas Antiquités » à Limoges ! Même sourire, même camionnette blanche. Il avait pris le collier de ma mère pour 30 €|delmas7]].',3],['armand.expertise','Madame, vous confondez. Bonne journée.',0],['jeanne.vdl','Intéressant…',1]]}],
  ['15 déc.','[[En tournée à Bordeaux aujourd’hui|tour7]] : quartier Saint-Augustin, puis Caudéran. Estimation gratuite à domicile !'],
  ['15 déc.','Belle trouvaille du jour : [[une Lip Himalaya des années 60, gravée, achetée à une adorable dame|lipph]]. Ces montres ont une âme.',{cm:[['collec.horlo','Gravée comment ? Elle est à vendre ?',2],['armand.expertise','En privé 😉',0]]}],
  ['8 déc.','Périgueux, merci pour l’accueil !']]},
 'marie_lim87':{c:7,n:'Marie L.',col:'#6b6b9a',bio:'Limoges. Fille d’une maman de 88 ans.',posts:[
  ['2 févr.','Un an que maman s’est fait avoir par un faux expert. Il a été jugé, mais le collier n’est jamais revenu.']]},
 'marcel.grilles':{c:8,n:'Marcel Roux',col:'#2f5e8a',bio:'Auteur de mots fléchés pour La Dépêche du Bassin pendant 40 ans. Uzès de naissance, Arcachonnais de cœur.',posts:[
  ['2 oct.','Toujours la même balade : [[mon phare préféré, ses 258 marches|phare8]], et un café chez Lucette après. Le bonheur tient en peu de choses.'],
  ['20 sept.','Gaston, mon vieux chien, refuse toujours de monter les marches. Sage animal.',{cm:[['bastien.rx','Embrasse-le pour moi 🐶',3]]}],
  ['12 août','Ce soir, jazz sur la plage. Rien ne vaut un saxophone face à l’océan.'],
  ['1er juin','Nouvelle grille demain : thème « les huîtres ». Bon courage !'],
  ['15 mars','Je suis né à Uzès, mais c’est le Bassin qui m’a adopté.']]},
 'bastien.rx':{c:8,n:'Bastien Roux',col:'#3f8f5a',bio:'Neveu de Marcel. Les énigmes, c’est de famille.',posts:[
  ['28 nov.','Repose en paix, tonton Marcel. Je finirai tes grilles.']]},
 'regis.roux33':{c:8,n:'Régis Roux',col:'#7a2f2f',bio:'Arcachon. Immobilier, voile, barbecue.',posts:[
  ['1er déc.','Succession de tonton : [[pas de testament, rien. On vend la maison au printemps|rnot]], ça règle tout.',{cm:[['bastien.rx','Tonton disait le contraire…',2]]}],
  ['5 sept.','[[Toute la matinée chez le notaire à Gujan avec tonton pour ses papiers|regis]] 😴 Heureusement, huîtres à midi.',{cm:[['marcel.grilles','Merci d’avoir conduit, mon grand.',5]]}],
  ['14 juil.','Régate du 14 juillet : deuxièmes ! ⛵']]},

 'ines.mrx':{c:0,n:'Inès Moreau',col:'#c9604f',av:'books',cv:'books',bio:'Libraire. Fan de jeux de société et de plantes qui meurent. 2e étage, côté rue.',posts:[
  ['14 déc.','Quelqu’un publie des photos de moi prises par ma fenêtre. Je ne me sens plus en sécurité chez moi.',{cm:[['margaux.b','Je suis à l’autre bout du monde et ça me rend malade. Porte plainte, je t’appelle ce soir.',24],['clem_rx','C’est horrible… tu as fermé tes rideaux ?',3],['theo.lamb','Courage voisine. Si tu as besoin de quoi que ce soit, je suis juste en face.',2]]}],
  ['28 nov.','Merci à @theo.lamb, le voisin de l’immeuble d’en face, qui m’a aidée à monter mon canapé.',{cm:[['theo.lamb','Avec plaisir ! Vue imprenable sur ton salon maintenant 😄',5],['hugo_dlt','Ce canapé était déjà infernal à porter quand on l’a acheté.',8]]}],
  ['20 nov.','Rupture officielle avec Hugo. On reste en bons termes, promis.',{cm:[['hugo_dlt','Promis. Je garde les jeux de société par contre.',41],['margaux.b','On t’aime fort ❤️',12]]}],
  ['12 nov.','Soirée jeux à la maison avec @hugo_dlt et @margaux.b. Victoire écrasante, évidemment.']]},
 'ombre_du_7':{c:0,n:'ombre',col:'#1f242c',bio:'Je vois tout.',posts:[
  ['13 déc.','[[Pistache|pist1]] s’est endormi sur le rebord pendant que je prenais les photos. Meilleur assistant.',{ph:'cat',cm:[['lou.dsg','Trop mignon le chat. Mais ce compte est flippant.',14],['nina_k','Signalé.',31],['ombre_du_7','Il adore surveiller la rue, comme moi.',0]]}],
  ['10 déc.','Le zoom de mon nouvel objectif est incroyable. On lit même les titres de ses livres.',{cm:[['karim.b','C’est quoi ton délire ? Laisse-la tranquille.',22]]}],
  ['8 déc.','Elle a encore oublié d’arroser son ficus. Deuxième étage, fenêtre de gauche.']]},
 'hugo_dlt':{c:0,n:'Hugo Delattre',col:'#4f63a0',av:'lyon',cv:'lyon',bio:'Développeur. Nouveau départ.',posts:[
  ['15 déc.','Deux semaines ici et [[pas une seule fois rentré à Paris|lyon]]. Lyon m’a adopté.',{ph:'lyonp',cm:[['ines.mrx','Ça te va bien, Lyon. Prends soin de toi.',6],['seb_dev','Tu viens au afterwork jeudi ?',2]]}],
  ['1 déc.','Premier jour dans mes nouveaux bureaux à Lyon !']]},
 'margaux.b':{c:0,n:'Margaux Bensaïd',col:'#7a5ac9',av:'mtl',cv:'mtl',bio:'Ingénieure son. Libraire le samedi avec Inès.',posts:[
  ['12 déc.','Il fait −18 °C ici. Je regrette tout.',{ph:'mtlp',cm:[['ines.mrx','Reviens vite, la librairie est vide sans toi !',9],['margaux.b','Encore 10 jours ! Je ramène du sirop d’érable.',4]]}],
  ['30 nov.','Envol pour [[trois semaines de stage à Montréal|mtl]] ! À bientôt la France.']]},
 'theo.lamb':{c:0,n:'Théo Lambert',col:'#3f8f5a',av:'lens',cv:'lens',med:[['lens','Le nouveau bébé : 300 mm. On voit tout, même de très loin.']],bio:'Photographe amateur. [[Immeuble d’en face du 7, vue imprenable|face]].',posts:[
  ['9 déc.','Nouvel objectif 300 mm reçu. Parfait pour photographier… les oiseaux.',{cm:[['marco_ph','300 mm en ville ? Il y a des oiseaux dans ta rue ? 😅',7],['theo.lamb','Tu serais surpris.',1]]}],
  ['2 déc.','Mon chat [[Pistache|pist2]] fête ses 5 ans d’adoption. Le temps passe vite.',{ph:'cat2',cm:[['ines.mrx','Il est trop beau ! Je le vois souvent sur ton rebord.',4],['anna.vz','Joyeux anniversaire Pistache 🐾',2]]}]]},

 'julien.rch':{c:1,n:'Julien Roche',col:'#4f63a0',av:'toys',cv:'toys',bio:'Comptable. Papa de deux monstres.',posts:[
  ['11 déc.','[[Jeudi = sport. Toujours.|sport]]',{cm:[['camille.ptn','À jeudi 😉🔪',4],['bastien_r','Sport ? Tu n’étais pas à la salle jeudi dernier, je t’aurais vu 🤔',6],['julien.rch','On n’y va pas aux mêmes heures 😉',0]]}],
  ['1 déc.','Bientôt [[10 ans avec Sophie, le 19 décembre|anniv]]. Il faut que ce soit mémorable.',{cm:[['sophie.roche','10 ans déjà…',3]]}]]},
 'camille.ptn':{c:1,n:'Camille Perrin',col:'#d2407a',bio:'Infirmière le jour, apprentie cheffe le jeudi soir 🍝',posts:[
  ['10 déc.','Jeudi soir, mon moment préféré de la semaine. Mon binôme a encore massacré ses poivrons 😂',{cm:[['atelier_saveurs','On progresse tous à notre rythme 😅',6],['camille.ptn','Il fait de son mieux, il a une bonne raison de s’entraîner 🤫',2]]}],
  ['3 déc.','Risotto réussi du premier coup. Le chef est fier, moi aussi.']]},
 'sophie.roche':{c:1,n:'Sophie Roche',col:'#c9604f',av:'board',cv:'board',bio:'Prof de maths.',posts:[['9 déc.','Les jeudis soir à la maison sont bien calmes en ce moment…',{ph:'boardp',cm:[['claire.dlm','Ça va toi ? On se fait un café ?',2]]}]]},
 'gym_pulse':{c:1,n:'Salle Pulse',col:'#e0a52a',av:'gym',cv:'gym',bio:'Salle de sport du quartier.',posts:[['1 déc.','Travaux : [[la salle est fermée tous les jeudis soir en décembre|gym]]. Merci de votre patience !',{ph:'gymp',cm:[['yanis.fit','Encore ?! Le jeudi c’était mon jour jambes.',11],['gym_pulse','Désolés ! Réouverture normale en janvier.',3]]}]]},
 'atelier_saveurs':{c:1,n:'Atelier Saveurs',col:'#a8473a',av:'risotto',cv:'risotto',med:[['cook','Nos élèves du jeudi en pleine action. On ne montre pas les visages, promis 🤫']],bio:'Cours de cuisine du soir. 12 rue des Halles.',posts:[
  ['11 déc.','[[Notre élève du jeudi prépare un dîner surprise pour ses 10 ans de mariage. Chut, on ne dit rien !|surprise]]',{cm:[['mamie.cuisine','Quel amour ! Sa femme a de la chance.',18],['atelier_saveurs','On ne dira rien 🤐',5]]}],
  ['4 déc.','Ce soir : risotto aux cèpes et fondant au chocolat.',{ph:'risp',cm:[['lea_gourmande','Il reste de la place jeudi prochain ?',1],['atelier_saveurs','Complet en décembre, désolés !',2]]}]]},

 'lina.hdd':{c:2,n:'Lina Haddad',col:'#c9604f',av:'rennes',cv:'rennes',bio:'Rennes. Orthophoniste. Thé, plantes, et trop de questions.',posts:[
  ['15 déc.','Hier soir, on fêtait nos trois ans. Ce matin, il est parti. Plus de compte, plus de téléphone. Ses affaires ont disparu pendant que j’étais au travail.',{ph:'emptyp',cm:[['nour.bk','J’arrive ce soir. Je t’aime fort.',14],['gwen_35','C’est pas possible… il a peut-être des problèmes ? 🙏',2],['lina.hdd','Des problèmes, on en parle à la personne avec qui on vit depuis trois ans.',9]]}],
  ['14 déc.','Trois ans avec toi ❤️',{cm:[['yanis.mrc','Merci pour tout, Lina.',1],['nour.bk','Les plus beaux 🥹',6]]}],
  ['2 sept.','Premier appart à deux, rue Saint-Michel. On ne repart plus 🏠',{ph:'rennesp',cm:[['yanis.mrc','Chez nous ❤️',3]]}]]},
 'yanis.mrc':{c:2,n:'Yanis Marchand',col:'#8a8a92',del:1,bio:'',posts:[]},
 'nour.bk':{c:2,n:'Nour Benkacem',col:'#7a5ac9',bio:'Meilleure amie de @lina.hdd depuis la 6e.',posts:[['16 déc.','Trois ans qu’on dînait avec lui tous les dimanches. Et on ne savait rien de lui en fait.',{cm:[['lina.hdd','❤️',0]]}]]},
 'immo_rennes':{c:2,n:'Rennes Centre Immobilier',col:'#23434c',bio:'Agence de location · Rennes centre.',posts:[['1 déc.','Appartement T2 rue Saint-Michel bientôt disponible. Visites à partir du 20 décembre.',{cm:[['lina.hdd','Pardon ??? C’est NOTRE appartement.',2]]}]]},
 'sarah.grn':{c:2,n:'Sarah Garnier',col:'#3f8f5a',av:'cake',cv:'nantes',bio:'Nantes 💙 Maman de Noé. Infirmière de nuit.',posts:[
  ['15 déc.','[[Ça y est ! Sa longue mission à Rennes est finie : papa rentre à la maison pour de bon 🏡|retour]]',{ph:'nantesp',cm:[['y.marchand44','Enfin chez nous. Pour de bon.',11],['manon.nts','Enfin réunis !! Noé doit être fou de joie 🥹',7]]}],
  ['12 nov.','[[Noé a 4 ans 🎂 Son papa a réussi à se libérer de sa mission à Rennes pour souffler les bougies avec nous.|noe]]',{ph:'cakep',cm:[['y.marchand44','Mes deux amours ❤️',19],['manon.nts','Joyeux anniversaire mon grand !',4]]}],
  ['3 oct.','Encore un week-end sans lui. Vivement que cette mission à Rennes se termine 😔',{cm:[['y.marchand44','Bientôt, promis ❤️',2]]}]]},
 'y.marchand44':{c:2,n:'Y. Marchand',col:'#4f63a0',av:'nantes',bio:'[[Papa de Noé 💙 · Nantes · Membre depuis 2019|compte2]]',posts:[['16 déc.','Enfin chez moi.',{cm:[['sarah.grn','❤️',0]]}]]},

 'emma.lrt':{c:3,n:'Emma Lartigue',col:'#c9604f',av:'archi',cv:'archi',bio:'Étudiante en archi. Rendu de projet le 22, au secours.',posts:[
  ['16 déc.','Trois nuits blanches pour ce projet. Désolée à tous ceux à qui je ne réponds plus.',{ph:'archp',cm:[['jules.archi','Courage, plus que 6 jours 😵',7],['emma.lrt','Merci 🥲 Téléphone en mode avion jusqu’au 22, je réponds à tout le monde après !',5]]}],
  ['10 déc.','Rappel à moi-même : un rendu d’archi, c’est trois nuits blanches. Pas une trahison 🙃',{cm:[['jules.archi','Il t’a encore fait une scène ?',3],['emma.lrt','On en parle plus tard 😕',0]]}]]},
 'jules.archi':{c:3,n:'Jules Ferrand',col:'#4f63a0',bio:'Archi 4e année. Café, maquettes, café.',posts:[['15 déc.','Atelier de maquettes ouvert toute la nuit jusqu’au rendu du 22. On est 30 à dormir ici 😴',{cm:[['emma.lrt','Moi la première 🙋‍♀️',4]]}]]},

 'chloe.vrn':{c:4,n:'Chloé Vernet',col:'#7a5ac9',av:'laptop',cv:'laptop',bio:'Cheffe de projet.',posts:[
  ['11 déc.','Séminaire à Lyon tout le week-end, très studieux !',{cm:[['nathan.grd','Bon courage ma chérie ❤️',1]]}]],arch:[['11 déc.','[[Week-end au soleil avec @max.riviera|archmax]]. Personne ne sait, chut.']]},
 'lucie.bureau':{c:4,n:'Lucie Marchal',col:'#3f8f5a',av:'office',cv:'office',bio:'Collègue de bureau, reine des tableurs.',posts:[['7 déc.','[[Séminaire annulé cette année|semi]], tout le monde en télétravail. Je ne m’en plains pas.',{cm:[['paul_rh','Budget coupé, désolé tout le monde !',4],['lucie.bureau','Tant mieux, je reste en pyjama 😌',6]]}]]},
 'martine.vrn':{c:4,n:'Martine Vernet',col:'#a8473a',bio:'Retraitée. Jardin, chorale et petits-enfants (un jour !).',posts:[['12 déc.','Ma fille devait venir déjeuner aujourd’hui, mais elle a un séminaire. Le gratin attendra 😔',{cm:[['chloe.vrn','Désolée maman, la prochaine fois promis ❤️',1]]}]]},
 'max.riviera':{c:4,n:'Maxime Riva',col:'#e0a52a',av:'nice2',cv:'nice',med:[['nice2','Coucher de soleil sur la baie, samedi. Bien accompagné 😏']],bio:'Nice. Soleil toute l’année.',posts:[['12 déc.','[[Nice, meilleure compagnie du monde|maxn]].',{ph:'terrace2',cm:[['sam.nce','C’est qui la compagnie ? 👀',5],['max.riviera','Secret 🤫',2]]}]]},
 'nathan.grd':{c:4,n:'Nathan Girard',col:'#4f63a0',av:'hosp',cv:'hosp',bio:'Infirmier de nuit.',posts:[['12 déc.','Week-end tout seul. Chloé en séminaire.',{ph:'hospp',cm:[['karine.ide','Garde de nuit avec moi alors ! ☕',3]]}]]},

 'cpt.richard':{c:5,n:'Capitaine Richard',col:'#1f7a8c',av:'wheel',cv:'wheel',bio:'Capitaine au long cours. Veuf. Cherche l’amour sincère.',ph:'captain',posts:[
  ['18 déc.','Bientôt réunis, ma chérie. [[Juste ce dernier virement de 2 000 € pour la taxe du port|money]].',{cm:[['odette.lmr','Je m’en occupe demain mon capitaine ❤️',1],['vigilance_arnaques','Madame, attention : aucun port ne fait payer de taxe comme ça.',37]]}],
  ['5 déc.','Encore en mer, loin de tout, mais mon cœur est à Dijon.',{cm:[['mireille.d','Le même cœur qui était à Tours en septembre, Richard ?',12],['odette.lmr','Je ne comprends pas votre message madame.',0]]}]]},
 'mireille.d':{c:5,n:'Mireille Dupuis',col:'#7a5ac9',bio:'Tours. Retraitée de La Poste. Méfiez-vous des beaux parleurs.',posts:[['2 déc.','Je préviens toutes les dames : un « capitaine au long cours » m’a écrit pendant deux mois. Il m’a coûté 1 500 €. Ne répondez pas.',{cm:[['vigilance_arnaques','Merci de témoigner, Madame. Ce n’est jamais la faute des victimes.',22]]}]]},
 'port_capitainerie':{c:5,n:'Capitainerie du port',col:'#23434c',av:'palais2',cv:'palais2',bio:'Compte officiel du port de commerce.',posts:[['10 déc.','Alerte : [[aucune taxe portuaire ne se paie par virement à un particulier|port]]. Signalez ce type de demande.',{ph:'portp',cm:[['jp.marin','Merci de le rappeler, ma voisine a failli se faire avoir.',12]]}]]},
 'odette.lmr':{c:5,n:'Odette Lemaire',col:'#c9604f',av:'knit',cv:'knit',bio:'Retraitée. Tricot et mots croisés.',posts:[['17 déc.','Mon Richard arrive pour Noël, je suis aux anges. Je lui tricote une écharpe.',{ph:'knitp',cm:[['paul.lmr','Maman, appelle-moi avant de faire quoi que ce soit, s’il te plaît.',2]]}]]},

 'lea.ptt':{c:6,n:'Léa Petit',col:'#a8473a',av:'sketch',cv:'sketch',med:[['sketch','Carnet du jour. Bientôt rempli de mer, j’espère.']],bio:'Illustratrice.',posts:[
  ['18 déc.','Le bout du monde.',{ph:'light',cm:[['clara.ptt','Tu es où ??? Réponds-moi !',2]]}],
  ['17 déc.','[[Besoin de couper quelques jours. Téléphone éteint, carnet allumé|lea1]].'],
  ['2 déc.','Je rêve d’aller dessiner à [[Chamonix, quand j’aurai le budget|cham]].',{ph:'champ',cm:[['zoe.ill','Un jour ! On ira ensemble 🏔️',3],['lea.ptt','Quand j’aurai gagné au loto 😂 En attendant je vise moins loin et moins cher.',1]]}]],arch:[['5 déc.','[[Candidature acceptée à la résidence @atelier_ecume !|ecume]] Dix jours sans réseau.']]},
 'zoe.ill':{c:6,n:'Zoé Lambert',col:'#3f8f5a',bio:'Illustratrice jeunesse. Atelier partagé avec @lea.ptt.',posts:[['15 déc.','L’atelier va être bien vide sans ma voisine de bureau pendant dix jours 🥲 Profite de tes tempêtes !',{cm:[['lea.ptt','Je te ramène un caillou 🪨',2]]}]]},
 'clara.ptt':{c:6,n:'Clara Petit',col:'#4f63a0',av:'flowers',cv:'flowers',bio:'Infirmière. Grande sœur de @lea.ptt.',posts:[['20 déc.','Léa, si tu lis ça, rappelle-moi s’il te plaît.',{cm:[['zoe.ill','Elle m’avait parlé d’une résidence d’artistes… je ne sais plus où.',6]]}]]},
 'atelier_ecume':{c:6,n:'Résidence L’Écume',col:'#1f7a8c',av:'cliffs',cv:'cliffs',bio:'Résidence d’artistes face à la mer. Pas de réseau, c’est le principe.',posts:[['17 déc.','Nos résidents d’hiver arrivent demain, [[par le bateau de 8 h 30 au départ de Quiberon|bateau]]. Phare, tempêtes et encre de Chine au programme.',{ph:'cliffp'}]]}
};
const PHC=[["archi", "Architectural drawings (Unsplash)", "Sergey Zolkin", "CC0 (Unsplash)", "https://commons.wikimedia.org/wiki/File:Architectural_drawings_%28Unsplash%29.jpg"], ["bal", "Boîte aux lettre ancienne porte.jpg", "Drong~commonswiki", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Bo%C3%AEte_aux_lettre_ancienne_porte.jpg"], ["board", "Tableau noir avec maths à Thiès - 01", "GastelEtzwane", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Tableau_noir_avec_maths_%C3%A0_Thi%C3%A8s_-_01.jpg"], ["books", "Old books on a shelf (Unsplash)", "Roman Kraft", "CC0 (Unsplash)", "https://commons.wikimedia.org/wiki/File:Old_books_on_a_shelf_%28Unsplash%29.jpg"], ["cake", "Happy birthday candles (Unsplash)", "Stephanie McCabe", "CC0 (Unsplash)", "https://commons.wikimedia.org/wiki/File:Happy_birthday_candles_%28Unsplash%29.jpg"], ["cat", "Cat napping by the window (Unsplash)", "Yanko Peyankov", "CC0 (Unsplash)", "https://commons.wikimedia.org/wiki/File:Cat_napping_by_the_window_%28Unsplash%29.jpg"], ["cham", "Mont Blanc depuis Chamonix", "Aiguille", "CC0", "https://commons.wikimedia.org/wiki/File:Mont_Blanc_depuis_Chamonix.JPG"], ["cliffs", "Falaises Etretat", "Dooblem", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Falaises_Etretat.jpg"], ["cook", "Woman prepares vegetables in kitchen with cutting board and knife during meal preparation", "Shixart1985", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Woman_prepares_vegetables_in_kitchen_with_cutting_board_and_knife_during_meal_preparation.jpg"], ["empty", "Empty apartment room with extension cord", "aismallard", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Empty_apartment_room_with_extension_cord.jpg"], ["fac7", "39 rue Boissonade, Paris 14e 2.jpg", "Celette", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:39_rue_Boissonade%2C_Paris_14e_2.jpg"], ["fac8", "10 Rue Sédillot, Paris (01).jpg", "Neoclassicism Enthusiast", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:10_Rue_S%C3%A9dillot%2C_Paris_%2801%29.jpg"], ["flowers", "Tulip-bouquet-vienna (Unsplash)", "Gábor Juhász", "CC0 (Unsplash)", "https://commons.wikimedia.org/wiki/File:Tulip-bouquet-vienna_%28Unsplash%29.jpg"], ["gym", "Pair of 8kg dumbbells (Unsplash)", "Cyril Saulnier", "CC0 (Unsplash)", "https://commons.wikimedia.org/wiki/File:Pair_of_8kg_dumbbells_%28Unsplash%29.jpg"], ["hosp", "Corridor in Arrowe Park Hospital", "Rodhullandemu", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Corridor_in_Arrowe_Park_Hospital.jpg"], ["knit", "Knitting needles", "Danielle Keller", "Domaine public", "https://commons.wikimedia.org/wiki/File:Knitting_needles.jpg"], ["laptop", "Laptop on a desk (Unsplash)", "Aleksi Tappura", "CC0 (Unsplash)", "https://commons.wikimedia.org/wiki/File:Laptop_on_a_desk_%28Unsplash%29.jpg"], ["lens", "Long-lens camera in close-up (Unsplash)", "Matthew Hamilton", "CC0 (Unsplash)", "https://commons.wikimedia.org/wiki/File:Long-lens_camera_in_close-up_%28Unsplash%29.jpg"], ["lyon", "Lyon basilique de fourvière", "Imbolcus", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Lyon_basilique_de_fourvi%C3%A8re.jpg"], ["mtl", "Montreal Winter Snowing", "Wiki-asd-97", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Montreal_Winter_Snowing.jpg"], ["nantes", "Château des ducs de Bretagne Nantes 01", "jean-louis Zimmermann", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_des_ducs_de_Bretagne_Nantes_01.jpg"], ["nice", "Promenade des Anglais (22261311858)", "piet theisohn", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Promenade_des_Anglais_%2822261311858%29.jpg"], ["nice2", "Nice Sunset2", "miketnorton", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Nice_Sunset2.jpg"], ["office", "Laptop on a neat desk (Unsplash)", "Norbert Levajsics", "CC0 (Unsplash)", "https://commons.wikimedia.org/wiki/File:Laptop_on_a_neat_desk_%28Unsplash%29.jpg"], ["palais", "Feux du Palais", "Patrice78500", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Feux_du_Palais.jpg"], ["palais2", "Belle-ile Le Palais entree du port et sa citadelle", "Remi Jouan", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Belle-ile_Le_Palais_entree_du_port_et_sa_citadelle.JPG"], ["rennes", "La Place des Lices - Rennes - 03", "Erwan Corre", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:La_Place_des_Lices_-_Rennes_-_03.jpg"], ["risotto", "Risotto alla Milanese", "Number55", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Risotto_alla_Milanese.JPG"], ["sketch", "Pencil shavings on a notebook (Unsplash)", "Angelina Litvin", "CC0 (Unsplash)", "https://commons.wikimedia.org/wiki/File:Pencil_shavings_on_a_notebook_%28Unsplash%29.jpg"], ["toys", "Wooden toys (cropped)", "Pratheepps", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Wooden_toys_%28cropped%29.JPG"], ["wheel", "Ship's Wheel (28095240538)", "daryl_mitchell", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Ship%27s_Wheel_%2828095240538%29.jpg"]];
const M={
 w0:{f:'Nadia Ferhat',a:'nadia@pistes.fr',s:'Ta méthode, petit rappel',d:'14 déc.',b:`Salut Alex,

Je t’envoie ta première cliente, son mail est juste au-dessus. Rappel de la méthode :

1. Lis la demande du client. Clique sur chaque @pseudo : le profil s’ouvre dans le navigateur, sur Flux.
2. Fouille chaque profil : publications, photos, médias, et les commentaires en dessous. Les gens y racontent plus qu’ils ne croient.
   Tu peux aussi écrire en message privé aux témoins (bouton « Message » sur leur profil). Toujours poli, toujours honnête : tu dis qui tu es, tu ne te fais jamais passer pour quelqu’un d’autre.
3. Quand un passage est surligné en jaune, clique dessus : il est noté dans ton Carnet. Ce sont tes indices.
4. Compare les indices. Pour Inès : qui a un lien avec ce compte anonyme ? Cherche un détail que @ombre_du_7 raconte sur lui-même, et retrouve-le chez quelqu’un d’autre.
5. Réponds au client avec le bouton « Répondre » de son mail (le rapport est en bas du mail) : choisis ta conclusion, puis LA preuve qui la démontre (un indice de ton Carnet).
6. Avec l’argent gagné, achète de nouveaux outils sur ton téléphone : à la fin de chaque affaire, lève-toi, va sur le canapé et ouvre-le. Certaines affaires en auront besoin.

Et la règle d’or : on ne s’introduit jamais dans le téléphone ou le compte de quelqu’un. On travaille avec ce qui est public, ou ce que le client nous confie sur ses propres appareils.

Ne te limite pas à Flux : dans le Navigateur, l’onglet Trouvo cherche sur tout le web (sites, journaux, annuaires pro, forums). Et l’app Plans montre les lieux, les horaires, les avis signés et la vue de la rue. Les clients veulent maintenant deux preuves : une principale, et une complémentaire trouvée hors de Flux.

Si tu bloques, le Carnet propose des indices.

Nadia`},
 c0:{c:0,f:'Inès Moreau',a:'ines.moreau@pigeonmail.fr',s:'Un compte anonyme me harcèle',d:'14 déc.',b:`Bonjour,

Depuis deux semaines, un compte anonyme sur Flux, @ombre_du_7, publie des photos de moi prises à travers ma fenêtre, avec des commentaires que seul un proche peut connaître.

J’habite au 7 rue des Tanneurs, 2e étage. Mon profil : @ines.mrx.

J’ai déjà porté plainte, mais la police me demande des éléments. Pouvez-vous découvrir qui se cache derrière ?

Inès

PS : il m’écrit aussi en message privé. Je vous ai transféré toute notre conversation : elle est dans la messagerie de Flux (la bulle en haut à droite).`},
 c1:{c:1,f:'Sophie Roche',a:'sophie.roche@velomail.fr',s:'Mon mari me ment-il ?',d:'15 déc.',b:`Bonsoir,

Mon mari Julien (@julien.rch) rentre tard tous les jeudis. Il dit qu’il va à la salle de sport, mais son sac n’a pas bougé du placard depuis un mois.

Sur notre tablette familiale, j’ai trouvé cette photo qu’il a prise jeudi dernier. Je ne sais pas où c’est.

Cette tablette est à toute la famille, on l’utilise tous les quatre. Je vous y ai donné accès à distance : vous la trouverez dans l’app « Tablette » de votre ordinateur. Photos, notes, agenda, messages de la famille… fouillez tout ce qui peut aider.

Est-ce qu’il me trompe ? Je préfère savoir.

Sophie`,ph:'hands'},
 c2:{c:2,f:'Lina Haddad',a:'lina.haddad@pigeonmail.fr',s:'Il a disparu le lendemain de nos 3 ans',d:'16 déc.',b:`Bonsoir,

Lundi, on fêtait nos trois ans avec Yanis (@yanis.mrc). Mardi matin, il est parti au travail comme d’habitude. Le soir, la moitié de l’appartement était vide. Son compte Flux est supprimé, son numéro ne répond plus.

Trois ans. Je ne connais même pas sa mère : il allait la voir « à Nantes, un week-end sur deux, parce qu’elle est malade ».

J’ai pensé me connecter à sa banque en ligne avec un ancien code qu’il m’avait donné. Ma sœur m’a dit que c’était illégal, alors je ne l’ai pas fait. Je vous envoie seulement le relevé de notre compte commun, qui est aussi à mon nom.

Je vous ai aussi transféré nos derniers messages (messagerie de Flux). Mon profil : @lina.hdd.

Je veux juste comprendre.

Lina`,doc:'releve'},
 c3:{c:3,f:'Dorian Faure',a:'dorian.f@velomail.fr',s:'Mission bien payée',d:'17 déc.',b:`Salut,

Ma copine Emma (@emma.lrt) est bizarre depuis une semaine, elle ne répond plus à mes messages.

Je veux que tu installes une appli espion sur son téléphone pour lire ses conversations. Je peux te le passer pendant qu’elle dort. Je paie le double de ton tarif.

Je t’ai transféré nos derniers messages (messagerie de Flux), tu verras qu’elle est bizarre.

C’est quand tu veux.

Dorian`},
 c4:{c:4,f:'Nathan Girard',a:'nathan.girard@pigeonmail.fr',s:'Je veux juste la vérité',d:'18 déc.',b:`Bonsoir,

Le week-end dernier, ma compagne Chloé (@chloe.vrn) était « en séminaire à Lyon ». Depuis, elle est distante, elle évite mes appels. Samedi soir, elle m’a envoyé cette photo, « la vue de son hôtel ».

Je ne veux pas fouiller dans ses affaires. Je veux juste savoir si elle me ment, à partir de ce qu’elle publie et de ce qu’elle m’a envoyé. Je vous ai transféré nos messages du week-end, dans la messagerie de Flux.

Nathan`,ph:'terrace'},
 c5:{c:5,f:'Paul Lemaire',a:'paul.lemaire@pigeonmail.fr',s:'Ma grand-mère et son « capitaine »',d:'19 déc.',b:`Bonjour,

Ma grand-mère Odette (@odette.lmr, 74 ans) parle tous les jours depuis deux mois avec un certain @cpt.richard sur Flux. Elle ne l’a jamais vu, il est toujours « en mer ».

Il lui demande maintenant 2 000 € pour une « taxe du port » avant de venir la voir à Noël. Elle est prête à les envoyer.

Pouvez-vous m’aider à lui ouvrir les yeux, avec douceur ?

Mamie a accepté que vous lisiez ses messages avec lui : je vous les ai transférés dans la messagerie de Flux. Ça me brise le cœur de les lire.

Paul`},
 c6:{c:6,f:'Clara Petit',a:'clara.petit@pigeonmail.fr',s:'Ma sœur ne répond plus',d:'20 déc.',b:`Bonsoir,

Ma petite sœur Léa (@lea.ptt) ne répond plus depuis trois jours. Son téléphone est éteint. Elle a dit qu’elle avait « besoin de couper », mais je suis morte d’inquiétude.

Pouvez-vous m’aider à savoir où elle est ?

Je vous ai transféré nos derniers messages, dans la messagerie de Flux. Elle a l’air si légère dedans… je ne comprends pas.

Clara`},
 c7:{c:7,f:'Jeanne Vidal',a:'jeanne.vidal@pigeonmail.fr',s:'Ma grand-mère s’est fait avoir',d:'21 déc.',b:`Bonsoir,

Le 15 décembre, un homme a sonné chez ma grand-mère Rose, 84 ans, à Bordeaux. Très poli, « expert agréé ». Il est reparti avec la montre de mon grand-père, une montre en or gravée à leurs initiales, pour 60 €. Mamie pleure depuis.

La police veut bien prendre la plainte, mais il leur faut une identité. Sa carte de visite :

{{doc:carte7}}

Et le « reçu » qu’il lui a laissé :

{{doc:recu7}}

Dernière chose : le certificat de la montre est dans le coffret à bijoux de Mamie, fermé par un petit cadenas. Mamie dit que le code, « c’est le jour où Papi m’a demandée en mariage, jour et mois ». Elle ne se souvient plus de la date… Ma tante Hélène, elle, le raconte chaque année.

{{lock:l7}}

Je veux savoir qui il est vraiment, et où est la montre.

Jeanne`},
 c8:{c:8,f:'Bastien Roux',a:'bastien.roux@pigeonmail.fr',s:'Les énigmes de mon oncle',d:'22 déc.',b:`Bonsoir,

Mon oncle Marcel est mort en novembre. Il a écrit des mots fléchés toute sa vie. Il me répétait : « Ne t’inquiète pas pour la maison, tout est en règle. »

Mon cousin Régis affirme qu’il n’y a aucun testament, et il veut vendre la maison d’Arcachon au printemps. Je n’y crois pas.

En octobre, Marcel m’a envoyé cette carte postale. Je n’y avais rien compris. Maintenant, je pense que c’était un message.

{{doc:carte8}}

{{lock:l8}}

Je ne veux rien forcer, ni accuser personne sans preuve. Juste savoir la vérité, et quoi faire.

Bastien`},
 lucie8:{c:8,f:'Lucette Brana',a:'cafe.vigie@pigeonmail.fr',s:'La grille de Marcel',d:'22 déc.',b:`Bonsoir,

Vous appelez pour Marcel ? Ce cher homme. Il buvait son café ici tous les jours après sa montée au phare.

En septembre, il m’a confié une enveloppe « pour Bastien, s’il vient la chercher ». Dedans, une grille. Je vous la recopie, je n’y comprends rien :

1. Le nom de mon vieux chien.
2. Ma ville de naissance.
3. La musique que j’aime écouter sur la plage.
4. La ville du Bassin où je vis.
5. Le mot qu’il faut lire à l’envers : « ettesion ».

{{lock:l8b}}

Bon courage. Il vous aimait beaucoup.

Lucette`},
 h7:{f:'Nadia Ferhat',a:'nadia@pistes.fr',s:'Coup de pouce gratuit : remonter la piste',d:'21 déc.',b:`Une carte de visite peut mentir. Un nom aussi. Mais une montre gravée et numérotée, non.

Ouvre d’abord le coffret de Rose : la date est racontée par quelqu’un de la famille, sur Flux. Ensuite, suis la montre : où se revend une montre de collection ? Et qui la vend ?

Je vois que tu bloques un peu, alors voici un coup de pouce offert : il ne réduit pas ta prime. Les autres indices du Carnet, eux, coûtent 10 % chacun.

Nadia`},
 h8:{f:'Nadia Ferhat',a:'nadia@pistes.fr',s:'Coup de pouce gratuit : penser comme Marcel',d:'22 déc.',b:`Marcel parlait en énigmes, mais il ne trichait jamais : toutes les réponses sont quelque part en public.

La carte postale : chaque lettre a avancé de trois places dans l’alphabet. Fais-la reculer. Ensuite, le profil Flux de Marcel est ton dictionnaire.

Je vois que tu bloques un peu, alors voici un coup de pouce offert : il ne réduit pas ta prime. Les autres indices du Carnet, eux, coûtent 10 % chacun.

Nadia`},
 ok7:{f:'Jeanne Vidal',a:'jeanne.vidal@pigeonmail.fr',s:'Il s’appelle Frédéric Delmas',d:'22 déc.',b:`Les policiers ont pris votre dossier très au sérieux : déjà condamné, même méthode, et le numéro de série qui correspond au certificat. L’annonce Brocantik a été bloquée, la montre est saisie.

Mamie a mis sa plus belle robe pour aller déposer plainte. Elle dit que Papi aurait été fier de vous.

Merci, du fond du cœur.

Jeanne`},
 ok8:{f:'Bastien Roux',a:'bastien.roux@pigeonmail.fr',s:'Le testament existe',d:'23 déc.',b:`Maître Lacaze a vérifié le fichier des dernières volontés : le testament de Marcel est bien enregistré, déposé chez elle le 5 septembre. Régis était là ce jour-là. Il a fini par l’avouer.

La maison ne sera pas vendue. Marcel l’a laissée « à celui qui saura lire mes grilles ».

Je crois qu’il savait que je viendrais vous voir. Merci.

Bastien`},
 h0:{f:'Nadia Ferhat',a:'nadia@pistes.fr',s:'Coup de pouce gratuit : le chat de l’ombre',d:'14 déc.',b:`@ombre_du_7 parle de son chat. Ce prénom, cherche-le partout : sur Flux, mais aussi sur le web.

Dans le Navigateur, ouvre l’onglet Trouvo et tape « pistache ». Puis ouvre l’app Plans et cherche « rue des Tanneurs » : regarde ce qu’il y a en face du n° 7 (bouton « Vue de la rue »).

Je vois que tu bloques un peu, alors voici un coup de pouce offert : il ne réduit pas ta prime. Les autres indices du Carnet, eux, coûtent 10 % chacun.

Nadia`},
 h1:{f:'Nadia Ferhat',a:'nadia@pistes.fr',s:'Coup de pouce gratuit : le jeudi soir',d:'15 déc.',b:`Sophie t’a ouvert la tablette familiale : commence par là (app Tablette).

Ensuite, sors de Flux : tape « Atelier Saveurs » dans Trouvo, et ouvre la fiche de l’atelier dans Plans. Les clients y laissent des avis signés…

Je vois que tu bloques un peu, alors voici un coup de pouce offert : il ne réduit pas ta prime. Les autres indices du Carnet, eux, coûtent 10 % chacun.

Nadia`},
 h2:{f:'Nadia Ferhat',a:'nadia@pistes.fr',s:'Coup de pouce gratuit : suis l’argent',d:'16 déc.',b:`Le relevé de Lina est la clé : regarde les dépenses à Nantes et le nom sur le virement.

Tape « Garnier Nantes » dans Trouvo. Et dans Plans, cherche la boulangerie de Nantes qui apparaît sur le relevé : lis les avis, puis regarde la rue autour.

Je vois que tu bloques un peu, alors voici un coup de pouce offert : il ne réduit pas ta prime. Les autres indices du Carnet, eux, coûtent 10 % chacun.

Nadia`},
 h3:{f:'Nadia Ferhat',a:'nadia@pistes.fr',s:'Coup de pouce gratuit : avant de répondre à Dorian',d:'17 déc.',b:`Avant de lui répondre, tape « appli espion » dans Trouvo. La loi est très claire.

Je vois que tu bloques un peu, alors voici un coup de pouce offert : il ne réduit pas ta prime. Les autres indices du Carnet, eux, coûtent 10 % chacun.

Nadia`},
 h4:{f:'Nadia Ferhat',a:'nadia@pistes.fr',s:'Coup de pouce gratuit : le séminaire',d:'18 déc.',b:`Tape « Chloé Vernet » dans Trouvo : son entreprise a publié une annonce. Et la terrasse de la photo, cherche « Voile Bleue » dans Plans.

Je vois que tu bloques un peu, alors voici un coup de pouce offert : il ne réduit pas ta prime. Les autres indices du Carnet, eux, coûtent 10 % chacun.

Nadia`},
 h5:{f:'Nadia Ferhat',a:'nadia@pistes.fr',s:'Coup de pouce gratuit : le capitaine',d:'19 déc.',b:`Tape « capitaine au long cours » dans Trouvo : un site de prévention connaît ce scénario par cœur.

Je vois que tu bloques un peu, alors voici un coup de pouce offert : il ne réduit pas ta prime. Les autres indices du Carnet, eux, coûtent 10 % chacun.

Nadia`},
 h6:{f:'Nadia Ferhat',a:'nadia@pistes.fr',s:'Coup de pouce gratuit : où est Léa ?',d:'20 déc.',b:`Tape « Écume résidence » dans Trouvo. Puis cherche la résidence dans Plans : sa fiche donne un moyen de joindre quelqu’un sur place.

Je vois que tu bloques un peu, alors voici un coup de pouce offert : il ne réduit pas ta prime. Les autres indices du Carnet, eux, coûtent 10 % chacun.

Nadia`},
 ok0:{f:'Inès Moreau',a:'ines.moreau@pigeonmail.fr',s:'Merci infiniment',d:'15 déc.',b:`Le voisin d’en face… J’ai transmis vos éléments à la police. Le compte @ombre_du_7 a été supprimé dans l’heure.

Je vais enfin pouvoir ouvrir mes rideaux. Votre paiement est parti.

Inès`},
 ok1:{f:'Sophie Roche',a:'sophie.roche@velomail.fr',s:'Je me sens bête (et heureuse)',d:'16 déc.',b:`Des cours de cuisine ! Pour nos 10 ans !

Je ne dirai rien, je ferai la surprise. Merci d’avoir cherché la vérité plutôt que de confirmer mes peurs.

Sophie`},
 ok2:{f:'Lina Haddad',a:'lina.haddad@pigeonmail.fr',s:'Re : Il a disparu le lendemain de nos 3 ans',d:'17 déc.',b:`J’ai lu votre rapport trois fois.

Puis j’ai écrit à Sarah. Elle ne savait rien. Pour elle, Yanis était « en mission à Rennes » depuis trois ans, et rentrait un week-end sur deux.

On a parlé deux heures au téléphone. Deux femmes, le même homme, la même histoire de « mère malade ». Elle l’a mis dehors ce soir.

Je ne sais pas encore ce que je ressens. Mais au moins, je sais. Merci.

Lina`},
 ok3:{f:'Dorian Faure',a:'dorian.f@velomail.fr',s:'Re : Mission bien payée',d:'18 déc.',b:`Ok… J’ai lu ce que tu m’as envoyé sur la loi. Et j’ai vu son post : elle rendait un projet d’école.

Je lui ai juste demandé comment elle allait. Elle m’a répondu en dix minutes.

Merci de m’avoir dit non.

Dorian`},
 ok4:{f:'Nathan Girard',a:'nathan.girard@pigeonmail.fr',s:'Merci pour votre honnêteté',d:'19 déc.',b:`Ça fait mal, mais je préfère savoir. Je vais lui parler calmement à son retour.

Merci de l’avoir fait sans fouiller dans son téléphone. Je n’aurais pas voulu ça.

Nathan`},
 ok5:{f:'Paul Lemaire',a:'paul.lemaire@pigeonmail.fr',s:'Elle n’a rien envoyé',d:'20 déc.',b:`Quand elle a vu d’où venait la photo de son « capitaine », elle a ri jaune, puis elle a pleuré un peu. On a signalé le compte et porté plainte ensemble.

Elle vient passer Noël chez nous. Merci.

Paul`},
 ok6:{f:'Clara Petit',a:'clara.petit@pigeonmail.fr',s:'Elle va bien !',d:'21 déc.',b:`J’ai appelé la résidence de Belle-Île. Ils me l’ont passée : elle dessine des phares toute la journée et elle va très bien.

On s’est promis qu’elle me préviendrait la prochaine fois. Merci du fond du cœur.

Clara`}
};
const BAD=['Hmm, ça ne colle pas','Je ne suis pas convaincu'];

/* ================= ÉTAT ================= */
const KEY='pistes-save-v1';
const fresh=()=>({v:1,look:null,started:false,scene:'apt',case:0,arrived:-1,notify:false,inbox:[],read:[],clues:[],rev:[],tools:[],money:0,xp:0,rep:3,hints:{},dyn:{},seen:[],dm:{},dmSeen:[],rp:{},locks:[],ended:false,sel:null});
let S=fresh();
const track=n=>{try{window.goatcounter?.count?.({path:'evt-'+n,title:n,event:true})}catch(e){}};
const KEYB='pistes-save-bak';
const save=()=>{try{const j=JSON.stringify(S);localStorage.setItem(KEY,j);if(S.started)localStorage.setItem(KEYB,j)}catch(e){}};
try{navigator.storage?.persist?.()}catch(e){}
/* code de sauvegarde : PISTES1-<base64 du JSON> */
const svCode=()=>'PISTES1-'+btoa(unescape(encodeURIComponent(JSON.stringify(S))));
const svRead=t=>{t=String(t||'').replace(/\s+/g,'');const m=t.match(/PISTES1-([A-Za-z0-9+/=]+)/);if(!m)return null;try{const j=JSON.parse(decodeURIComponent(escape(atob(m[1]))));return j&&j.v&&Array.isArray(j.inbox)?j:null}catch(e){return null}};
function svPanel(){
  document.querySelector('#svp')?.remove();
  const o=document.createElement('div');o.className='over';o.id='svp';const st=S.started;
  o.innerHTML=`<div class="card svc"><h2>Ma sauvegarde</h2>
  <p>Ta partie est enregistrée automatiquement dans ce navigateur. Pour ne jamais la perdre (historique effacé, autre téléphone, autre ordinateur), garde ce code quelque part : dans tes notes, ou en fichier.</p>
  ${st?`<p class="svi2">Affaire ${Math.min(S.case+1,CASES.length)} sur ${CASES.length} · ${euro(S.money)} · niveau ${lvl()}</p>
  <textarea id="svT" readonly rows="3">${svCode()}</textarea>
  <div class="row"><button class="btn" id="svCp">Copier le code</button><button class="btn alt" id="svDl">Télécharger le fichier</button></div>`:'<p class="svi2">Pas encore de partie en cours.</p>'}
  <h3>Reprendre une partie</h3><p>Colle ton code, ou ouvre ton fichier de sauvegarde.</p>
  <textarea id="svI" rows="3" placeholder="PISTES1-…"></textarea>
  <div class="row"><button class="btn" id="svLd">Charger ce code</button><label class="btn alt svf">Ouvrir un fichier<input type="file" id="svFi" accept=".txt,text/plain" hidden></label><button class="btn alt" id="svX">Fermer</button></div>
  <p id="svM" class="svm"></p></div>`;
  document.body.appendChild(o);const M2=t=>{o.querySelector('#svM').textContent=t};
  o.querySelector('#svX').onclick=()=>o.remove();
  o.querySelector('#svCp')?.addEventListener('click',async()=>{const t=o.querySelector('#svT');try{await navigator.clipboard.writeText(t.value);M2('Code copié. Colle-le dans tes notes.')}catch(e){t.select();document.execCommand('copy');M2('Code sélectionné : copie-le.')}track('sauvegarde-copiee')});
  o.querySelector('#svDl')?.addEventListener('click',()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([svCode()],{type:'text/plain'}));a.download='pistes-sauvegarde-'+(nm().toLowerCase().replace(/[^a-z0-9]+/g,'')||'partie')+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);M2('Fichier téléchargé.');track('sauvegarde-fichier')});
  const load=t=>{const j=svRead(t);if(!j)return M2('Ce code ne correspond pas à une sauvegarde Pistes.');
    if(S.started&&!confirm('Remplacer ta partie actuelle par cette sauvegarde ?'))return;
    try{localStorage.setItem(KEY,JSON.stringify(j));localStorage.setItem(KEYB,JSON.stringify(j))}catch(e){}track('sauvegarde-chargee');location.reload()};
  o.querySelector('#svLd').onclick=()=>load(o.querySelector('#svI').value);
  o.querySelector('#svFi').onchange=e=>{const f=e.target.files[0];if(f)f.text().then(load)};
}
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const lvl=()=>1+Math.floor(S.xp/100);
const euro=n=>n.toLocaleString('fr-FR')+' €';
const toast=t=>{const d=document.createElement('div');d.textContent=t;$('#toast').append(d);setTimeout(()=>d.remove(),3200)};
const has=k=>S.clues.includes(k);
const msg=id=>M[id]||S.dyn[id];
const nm=()=>(S.look&&S.look.name)||'Alex';

/* ================= DOCUMENTS ET CADENAS (affaires difficiles) ================= */
const DOCS={
 carte7:`<div class="dcard"><div class="dc1">ARMAND EXPERTISE</div><div class="dc2">Expert agréé · Or · Montres · Souvenirs de famille</div><div class="dc3">12, cours de l’Argonne · Bordeaux<br>Flux : armand.expertise</div><div class="dc4">« L’or de vos souvenirs »</div></div>`,
 recu7:`<div class="drecu"><b>Reçu d’achat</b><br>Le 15/12, acheté à Mme Vidal : 1 montre homme ancienne, métal jaune, état d’usage.<br>Prix payé : <b>60 €</b> en espèces.<br><i>Signature illisible</i></div>`,
 carte8:`<div class="dpost"><div class="dpi">ARCACHON</div><div class="dpt">OH VHFUHW GRUW OD RX OD OXPLHUH WRXUQH<br><br><i>Décale-toi de trois cases, comme au jeu de l’oie. Bises, Marcel</i></div></div>`
};
const LOCKS={
 l7:{c:7,len:4,lab:'Coffret à bijoux de Rose',q:'Code à 4 chiffres : le jour et le mois de la demande en mariage (JJMM).',ans:['1407'],
  open:`Le coffret s’ouvre. Sous les boucles d’oreilles, un papier plié : le certificat d’origine de la montre de Papi. [[Lip Himalaya, n° de série 48217, gravure au dos « R ♥ P 1964 »|certif]].`},
 l8:{c:8,len:0,lab:'Carte postale de Marcel',q:'Écris la phrase déchiffrée (ou juste le lieu dont elle parle).',ans:['le secret dort la ou la lumiere tourne','secret dort la ou la lumiere tourne','la ou la lumiere tourne','phare','un phare','le phare'],
  open:`Bien vu : [[« Le secret dort là où la lumière tourne »|carte8]]. Un phare… mais lequel ?`},
 l8b:{c:8,len:5,lab:'La dernière grille de Marcel',q:'Les premières lettres des 5 réponses forment un mot.',ans:['gujan'],
  open:`G-U-J-A-N : [[Gujan, comme Gujan-Mestras|grille]], la ville voisine. Au dos de la grille, Marcel a écrit : « Pour Bastien. Tout est en règle, chez qui tu sais. »`}
};
function lockH(id){const L=LOCKS[id];if(!L)return '';const ok=S.locks?.includes(id);
  if(ok)return `<div class="lock op"><div class="lkh">🔓 <b>${esc(L.lab)}</b> · ouvert</div><div>${rich(L.open)}</div></div>`;
  return `<form class="lock" data-lk="${id}"><div class="lkh">🔒 <b>${esc(L.lab)}</b></div><p>${esc(L.q)}</p><div class="lkr"><input name="v" autocomplete="off" autocapitalize="off" spellcheck="false" ${L.len?`maxlength="${L.len}" inputmode="${/^\d+$/.test(L.ans[0])?'numeric':'text'}" style="width:${L.len*1.3+2}em;letter-spacing:.35em"`:'placeholder="Ta réponse"'} aria-label="${esc(L.lab)}"><button class="pbtn">Ouvrir</button></div></form>`}
/* ================= TEXTE ENRICHI ================= */
function rich(t){
  if(/\{\{(doc|lock):\w+\}\}/.test(t))return String(t).split(/(\{\{(?:doc|lock):\w+\}\})/).map((p,i)=>{if(!(i%2))return rich(p);const [,ty,id]=p.match(/\{\{(doc|lock):(\w+)\}\}/);return ty==='doc'?(DOCS[id]||''):lockH(id)}).join('');
  return String(t).split(/(\[\[[^\]]+?\|\w+\]\])/).map((p,i)=>{
    if(i%2){const m=p.match(/^\[\[(.+)\|(\w+)\]\]$/);return `<button class="clue${has(m[2])?' got':''}" data-k="${m[2]}">${inner(m[1])}</button>`}
    return inner(p);
  }).join('');
}
function inner(s){return esc(s).replace(/(^|[^\w.])@([a-z0-9_.]*[a-z0-9_])/gi,(a,b,h)=>P[h]?`${b}<span class="men" role="link" tabindex="0" data-h="${h}">@${h}</span>`:a)}

function photo(id){
  const p=PH[id];let h=`<div class="ph"><div class="img"><img src="photos/${p.img}.jpg" alt="" loading="lazy" decoding="async"></div><div class="cap">${rich(p.cap)}</div>`;
  const tl=[];
  if(p.meta)tl.push(['meta','Méta : lire les métadonnées']);
  if(p.rev)tl.push(['loupe','Loupe : recherche inversée']);
  if(tl.length){
    h+='<div class="tl">'+tl.map(([tool,lab])=>{
      const own=S.tools.includes(tool),done=S.rev.includes(id+':'+tool);
      if(done)return '';
      return own?`<button class="tbtn" data-run="${tool}" data-ph="${id}">${lab}</button>`:`<button class="tbtn lock" data-shop="1">Outil requis : ${TOOLS[tool].n} (à acheter sur ton téléphone)</button>`;
    }).join('')+'</div>';
    for(const [tool] of tl)if(S.rev.includes(id+':'+tool)){const r=tool==='meta'?p.meta:p.rev;h+=`<div class="res">${rich(r.t)}</div>`}
  }
  return h+'</div>';
}

/* ================= INDICES ================= */
function addClue(k){
  if(has(k)){toast('Déjà noté dans le carnet');return}
  S.clues.push(k);save();toast('Noté : '+CL[k].t);
  if(k==='vigie'&&!S.inbox.includes('lucie8')){S.inbox.unshift('lucie8');save();setTimeout(()=>{toast('Tu as écrit au Café de la Vigie. Lucette t’a répondu !');AU.chime();refreshAll()},1200)}
  document.querySelectorAll(`.clue[data-k="${k}"]`).forEach(b=>b.classList.add('got'));
  refresh('carnet');
}
function runTool(tool,id){
  S.rev.push(id+':'+tool);const r=tool==='meta'?PH[id].meta:PH[id].rev;
  if(!has(r.k))S.clues.push(r.k);
  save();toast(TOOLS[tool].n+' : résultat ajouté au carnet');refreshAll();
}

/* ================= SON ================= */
const AU={ctx:null,on:true,bus:null,vol:(()=>{try{const v=parseFloat(localStorage.getItem('pistes-vol'));return isNaN(v)?.35:v}catch(e){return .35}})(),
  setVol(v){this.vol=v;try{localStorage.setItem('pistes-vol',v)}catch(e){}if(this.bus)this.bus.gain.value=this.on?v:0},
  start(){if(this.ctx)return;try{const C=window.AudioContext||window.webkitAudioContext;this.ctx=new C()}catch(e){return}const c=this.ctx;this.bus=c.createGain();this.bus.gain.value=this.on?this.vol:0;this.bus.connect(c.destination);
    const len=c.sampleRate*3,buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);let l=0;for(let i=0;i<len;i++){const w=Math.random()*2-1;l=(l+.02*w)/1.02;d[i]=w*.6+l*3}
    const mk=(type,f,q,g)=>{const s=c.createBufferSource();s.buffer=buf;s.loop=true;const fl=c.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const gn=c.createGain();gn.gain.value=g;s.connect(fl);fl.connect(gn);gn.connect(this.bus);s.start(0,Math.random()*2);return gn};
    mk('bandpass',1400,.5,.022);mk('lowpass',380,.7,.035);mk('highpass',5000,.3,.005);
    this.noise=buf;this.music()},
  // Petite musique d'enquête (jazz feutré, générée en direct)
  music(){
    const c=this.ctx,mg=c.createGain();mg.gain.value=0;mg.connect(this.bus);mg.gain.linearRampToValueAtTime(.5,c.currentTime+4);
    const dl=c.createDelay(1),fb=c.createGain(),dw=c.createGain();dl.delayTime.value=.42;fb.gain.value=.32;dw.gain.value=.35;dl.connect(fb);fb.connect(dl);dl.connect(dw);dw.connect(mg);
    const hz=m=>440*Math.pow(2,(m-69)/12);
    // Ré mineur : Dm9, Sib maj7, Sol m9, La7(b9)
    const CH=[[38,[50,53,57,60,64]],[34,[50,53,57,58,62]],[43,[50,53,55,58,62]],[33,[49,52,55,58,61]]];
    const BPM=68,beat=60/BPM,bar=beat*4;let t0=c.currentTime+.3,i=0;
    const env=(g,t,a,p,d)=>{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(p,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d)};
    const pad=(notes,t)=>{const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=780;lp.Q.value=.4;const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+1.4);g.gain.linearRampToValueAtTime(.045,t+bar-.6);g.gain.linearRampToValueAtTime(0,t+bar+.5);lp.connect(g);g.connect(mg);
      notes.slice(0,4).forEach((n,k)=>[-5,5].forEach(dt=>{const o=c.createOscillator();o.type='triangle';o.frequency.value=hz(n);o.detune.value=dt+k;o.connect(lp);o.start(t);o.stop(t+bar+.6)}))};
    const bass=(n,t,d)=>{const o=c.createOscillator(),g=c.createGain(),lp=c.createBiquadFilter();o.type='triangle';o.frequency.value=hz(n);lp.type='lowpass';lp.frequency.value=420;env(g,t,.02,.22,d);o.connect(lp);lp.connect(g);g.connect(mg);o.start(t);o.stop(t+d+.05)};
    const vib=(n,t)=>{const o=c.createOscillator(),o2=c.createOscillator(),g=c.createGain(),tr=c.createOscillator(),tg=c.createGain();o.type='sine';o2.type='sine';o.frequency.value=hz(n);o2.frequency.value=hz(n)*4.01;tr.frequency.value=5.2;tg.gain.value=.25;tr.connect(tg);tg.connect(g.gain);
      const g2=c.createGain();g2.gain.value=.08;o2.connect(g2);g2.connect(g);env(g,t,.008,.075,1.8);o.connect(g);g.connect(mg);g.connect(dl);[o,o2,tr].forEach(x=>{x.start(t);x.stop(t+1.9)})};
    const brush=(t,v)=>{const s=c.createBufferSource();s.buffer=this.noise;const f=c.createBiquadFilter();f.type='highpass';f.frequency.value=6000;const g=c.createGain();env(g,t,.01,v,.18);s.connect(f);f.connect(g);g.connect(mg);s.start(t,Math.random()*2,.25)};
    const sched=()=>{
      while(t0<c.currentTime+1.2){
        const [root,ns]=CH[i%4];pad(ns,t0);
        bass(root,t0,beat*1.6);bass(root+7,t0+beat*2,beat*1.2);if(i%2)bass(root+12,t0+beat*3.5,beat*.4);
        for(let b=0;b<4;b++){brush(t0+b*beat,b%2?.035:.015);brush(t0+b*beat+beat*.66,.012)}
        const mel=[...ns.slice(1)].map(n=>n+12);for(let k=0;k<3;k++)if(Math.random()<.7)vib(mel[Math.floor(Math.random()*mel.length)],t0+beat*(k*1.33+.66+(Math.random()<.3?.33:0)));
        t0+=bar;i++;
      }
    };
    sched();this.mt=setInterval(sched,400);
  },
  toggle(){this.on=!this.on;if(this.bus)this.bus.gain.value=this.on?this.vol:0;return this.on},
  step(){const c=this.ctx;if(!c||!this.on)return;const s=c.createBufferSource();s.buffer=this.noise;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=700;const g=c.createGain();const t=c.currentTime;g.gain.setValueAtTime(.35,t);g.gain.exponentialRampToValueAtTime(.001,t+.12);s.connect(f);f.connect(g);g.connect(this.bus);s.start(t,Math.random()*2,.15)},
  chime(){const c=this.ctx;if(!c||!this.on)return;[880,1318].forEach((fr,i)=>{const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+i*.14;o.type='sine';o.frequency.value=fr;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.12,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.9);o.connect(g);g.connect(this.bus);o.start(t);o.stop(t+1)})},
  buzz(){const c=this.ctx;if(!c||!this.on)return;const t=c.currentTime;[0,.11].forEach(d=>{const o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.value=150;g.gain.setValueAtTime(.05,t+d);g.gain.exponentialRampToValueAtTime(.001,t+d+.09);o.connect(g);g.connect(this.bus);o.start(t+d);o.stop(t+d+.1)})},
  click(){const c=this.ctx;if(!c||!this.on)return;const o=c.createOscillator(),g=c.createGain(),t=c.currentTime;o.frequency.value=1800;g.gain.setValueAtTime(.03,t);g.gain.exponentialRampToValueAtTime(.001,t+.04);o.connect(g);g.connect(this.bus);o.start(t);o.stop(t+.05)}
};

/* ================= APPARTEMENT (3D) ================= */
const STUB={toDesk:async()=>{},zoomScreen:async()=>{},unzoom:async()=>{},toCouch:async()=>{},placeDesk(){},setScreen(){},setNotify(){},setTime(){},setEquip(){}};
const R=()=>window.Room||STUB;
let busy=false;
function say(t,acts=[]){
  $('#say').hidden=false;$('#sayT').textContent=t;
  $('#acts').innerHTML=acts.map((a,i)=>`<button class="btn${i?' alt':''}" data-a="${i}">${esc(a[0])}</button>`).join('');
  $('#acts').onclick=e=>{const b=e.target.closest('[data-a]');if(b)acts[b.dataset.a][1]()};
}
function hud(){
  const c=CASES[Math.min(Math.max(S.arrived,0),CASES.length-1)];
  $('#hDay').textContent=c.day+' · '+c.time;$('#clock').textContent=c.time;$('#bigT').textContent=c.time;$('#bigD').textContent=c.day;$('#clockD').textContent=c.day.split(' ').slice(1).join(' ');
  $('#hLv').textContent=lvl();$('#hMoney').textContent=euro(S.money);$('#hRep').textContent=S.rep+'/5';$('#hCases').textContent=S.case+'/'+CASES.length;
  const [h,m]=c.time.split(':').map(Number);R().setTime(h,m);R().setEquip(S.tools);
}
async function goPC(){
  closePhone();if(busy||S.scene==='pc')return;busy=true;$('#say').hidden=true;R().setNotify(false);
  await R().toDesk();R().setScreen(S.notify?'mail':'on');await wait(350);
  await R().zoomScreen();S.scene='pc';S.notify=false;save();showPC(true);busy=false;
}
async function leavePC(){lbS=null;rLb();
  if(busy)return;busy=true;closeAll();$('#pc').classList.remove('on');document.body.classList.remove('pcon');S.scene='apt';save();
  $('#hud').hidden=false;R().pause?.(false);R().setScreen('on');await R().unzoom();
  await R().toCouch();R().setScreen('off');busy=false;aptIdle();
}
let arriving=false;
async function aptIdle(){
  hud();
  if(S.scene!=='apt')return;
  if(S.case>=CASES.length){
    say(`${CASES.length} affaires, ${CASES.length} clients soulagés. Pas mal, pour une seule personne et un vieux canapé.`,[['Voir le bilan',ending],['Retourner au PC',goPC]]);
    if(!S.ended)ending();return;
  }
  if(S.arrived<S.case){
    if(arriving)return;arriving=true;
    if(S.case!==0){arriving=false;say('Affaire classée. Je l’ai bien mérité, ce canapé. Un œil sur mon téléphone avant de dormir ?',[['Ouvrir mon téléphone',openPhone],['Passer au lendemain',nextDay]]);return}
    say('Encore une soirée de pluie… Personne n’a besoin d’un enquêteur ce soir ?');await wait(3200);
    S.arrived=S.case;S.inbox.unshift(...CASES[S.case].mails);S.notify=true;save();arriving=false;hud();AU.chime();
  }
  if(S.notify){R().setScreen('mail');R().setNotify(true);say('Ding ! L’écran du PC vient de s’allumer. Un nouveau mail, un client sans doute.',[['Aller au PC',goPC]]);return}
  R().setScreen('off');R().setNotify(false);
  say(`L’affaire de ${CASES[S.case].cl} n’est pas finie. On y retourne ?`,[['Aller au PC',goPC],['Mon téléphone',openPhone]]);
}
async function nextDay(){
  closePhone();if(arriving||S.arrived>=S.case||S.case>=CASES.length)return;arriving=true;$('#say').hidden=true;
  await timeskip(CASES[S.case].day);
  S.arrived=S.case;S.inbox.unshift(...CASES[S.case].mails);S.notify=true;save();arriving=false;hud();AU.chime();aptIdle();
}
/* ---- Téléphone (canapé) : bilan du jour + boutique d'outils ---- */
let phoneOn=false;
function openPhone(){if(S.scene==='pc')return;phoneOn=true;AU.click();track('telephone');rPhone()}
function closePhone(){phoneOn=false;$('#phone')?.remove()}
function rPhone(){
  let e=$('#phone');if(!phoneOn){e?.remove();return}
  if(!e){e=document.createElement('div');e.id='phone';document.body.appendChild(e)}
  const L=lvl(),pct=S.xp%100,done=S.case>0&&S.arrived<S.case,last=done?CASES[S.case-1]:null,next=S.case<CASES.length?CASES[S.case]:null,c=CASES[Math.min(Math.max(S.arrived,0),CASES.length-1)];
  const tools=Object.entries(TOOLS).map(([k,t])=>{const own=S.tools.includes(k),lock=L<t.lvl,poor=S.money<t.price;
    return `<div class="tool"><div class="tt"><span class="g" style="--c:${t.col}"><svg viewBox="0 0 24 24">${TIC[k]}</svg></span><h3>${t.n}<small>Niveau ${t.lvl} · ${euro(t.price)}</small></h3></div><p>${esc(t.d)}</p><div class="pr">${own?`<span class="tag v" style="margin:0">Installé</span><button class="sbtn" data-sell="${k}">Revendre</button>`:`<button class="pbtn" data-buy="${k}" ${lock||poor?'disabled':''}>${lock?'Niveau '+t.lvl+' requis':poor?'Solde insuffisant':'Acheter · '+euro(t.price)}</button>`}</div></div>`}).join('');
  const st=e.querySelector('.phb')?.scrollTop||0;
  e.innerHTML=`<div class="phf"><div class="phi"></div><div class="phsb"><b>${c.time}</b><span>●●● 82 %</span></div><div class="phb">
   <div class="phh"><small>${esc(c.day)}</small><h2>Bonsoir ${esc(nm())}</h2></div>
   ${last?`<div class="phc ok"><small>Affaire classée</small><b>${esc(last.t)}</b><span>${esc(last.cl)} a reçu ton rapport.</span></div>`:''}
   <div class="phc"><div class="phst"><div><small>Solde</small><b>${euro(S.money)}</b></div><div><small>Réputation</small><b>${S.rep}/5</b></div><div><small>Affaires</small><b>${S.case}/${CASES.length}</b></div></div><div class="lv"><b>Niveau ${L}</b><i><b style="width:${pct}%"></b></i><span class="hint">${S.xp} XP</span></div></div>
   <div class="phs"><span class="g" style="--c:#1f7a8c"><svg viewBox="0 0 24 24">${IC.shop}</svg></span><div><b>Pistes Labs</b><small>Outils légaux pour analyser ce qui est public. Revente remboursée.</small></div></div>
   <div class="tools">${tools}</div>
   ${done&&next?`<div class="phc nx"><small>Demain</small><b>${esc(next.day)}</b><span>${next.dif?`<span class="difb d-${norm(next.dif)}">${esc(next.dif)}</span> `:''}Un nouveau client t’écrira dans la soirée.</span></div>`:''}
  </div><div class="phbt">${done&&next?`<button class="pbtn" data-phn="next">Dormir · passer au lendemain</button>`:''}<button class="phx" data-phn="save">Ma sauvegarde</button><button class="phx" data-phn="close">Ranger le téléphone</button></div></div>`;
  e.querySelector('.phb').scrollTop=st;
}
async function timeskip(day){
  const o=$('#skip');o.textContent=day+', le soir';o.hidden=false;await wait(30);o.style.opacity=1;await wait(1700);hud();o.style.opacity=0;await wait(700);o.hidden=true;
}
/* ================= PC / FENÊTRES ================= */
const IC={
 mail:'<path d="M3 6h18v12H3z" fill="#fff"/><path d="M3 7l9 6 9-6" stroke="#0f6cbd" stroke-width="2" fill="none"/>',
 flux:'<circle cx="12" cy="12" r="8.5" fill="#fff"/><path d="M3.5 12h17M12 3.5c3 3 3 14 0 17M12 3.5c-3 3-3 14 0 17" stroke="#5b3fd1" stroke-width="1.6" fill="none"/>',
 carnet:'<rect x="5" y="3" width="14" height="18" rx="2" fill="#fff"/><path d="M8 8h8M8 12h8M8 16h5" stroke="#c98a12" stroke-width="2"/>',
 shop:'<path d="M5 8h14l-1.5 11h-11z" fill="#fff"/><path d="M9 8V6a3 3 0 016 0v2" stroke="#fff" stroke-width="2" fill="none"/>',
 tab:'<rect x="5" y="3" width="14" height="18" rx="2.5" fill="#fff"/><rect x="7" y="5.5" width="10" height="12" rx="1" fill="#5ac8fa"/><circle cx="12" cy="19.3" r=".8" fill="#2b2d33"/>',
 map:'<path d="M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2z" fill="#fff"/><path d="M9 4v14M15 6v14" stroke="#2f9a79" stroke-width="1.4"/><path d="M12 7.5a2.4 2.4 0 00-2.4 2.4c0 1.8 2.4 4.1 2.4 4.1s2.4-2.3 2.4-4.1A2.4 2.4 0 0012 7.5z" fill="#e5484d"/>',
 bin:'<path d="M7 7h10l-1 13H8z" fill="#e8eef5"/><path d="M5 7h14M10 4h4" stroke="#e8eef5" stroke-width="2"/>'
};
const APPS={
 mail:{n:'Mail',w:'Courrier',col:'#0f6cbd',r:rMail},
 flux:{n:'Navigateur',w:'Navigateur',col:'#5b3fd1',r:rFlux},
 carnet:{n:'Carnet',w:'Carnet d’enquête',col:'#e0a52a',r:rCarnet},
 map:{n:'Plans',w:'Plans',col:'#2f9a79',r:rPlans},
 tab:{n:'Tablette',w:'Tablette des Roche · accès partagé par Sophie',col:'#2b2d33',r:rTab,on:()=>S.arrived>=1}
};
const appOn=k=>!APPS[k].on||APPS[k].on();
const g=(k,c)=>`<span class="g" style="--c:${c||APPS[k]?.col||'#5d6a70'}"><svg viewBox="0 0 24 24">${IC[k]}</svg></span>`;
const SV={
 min:'<svg viewBox="0 0 10 10"><path d="M0 5h10" stroke="currentColor"/></svg>',
 max:'<svg viewBox="0 0 10 10"><rect x=".5" y=".5" width="9" height="9" fill="none" stroke="currentColor"/></svg>',
 x:'<svg viewBox="0 0 10 10"><path d="M0 0l10 10M10 0L0 10" stroke="currentColor"/></svg>',
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
 fwd:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
 rel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 12a8 8 0 11-2.3-5.6M20 4v5h-5"/></svg>',
 lockI:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>',
 reply:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 8L4 13l6 5M4 13h10a6 6 0 016 6"/></svg>',
 fwdm:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 8l6 5-6 5M20 13H10a6 6 0 00-6 6"/></svg>',
 arch:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v11h14V9M10 13h4"/></svg>',
 del:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
 flag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 21V4h11l-2 4 2 4H5"/></svg>',
 inbox:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 13l3-8h12l3 8v6H3z"/><path d="M3 13h5l1 3h6l1-3h5"/></svg>',
 sent:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l18-8-8 18-2-8z"/></svg>',
 draft:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
 star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 17l-5.6 3 1.3-6.2L3 9.5l6.3-.7z"/></svg>',
 clip:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 11l-8.5 8.5a5 5 0 01-7-7L13 4a3.3 3.3 0 014.7 4.7l-8.4 8.4a1.7 1.7 0 01-2.4-2.4L14.5 7"/></svg>',
 img:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 17l-5-5-9 8"/></svg>',
 send:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 20l18-8L3 4v6l12 2-12 2z"/></svg>',
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>',
 heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20s-7-4.4-9-9a4.8 4.8 0 019-3 4.8 4.8 0 019 3c-2 4.6-9 9-9 9z"/></svg>',
 cmt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5h16v11H9l-5 4z"/></svg>',
 rep:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9l4-4 4 4M8 5v10h8M20 15l-4 4-4-4M16 19V9H8"/></svg>',
 share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6"/></svg>',
 ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" width="18" height="18"><path d="M5 12l5 5 9-10"/></svg>',
 empty:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M3 13l3-8h12l3 8v6H3z"/><path d="M3 13h5l1 3h6l1-3h5"/></svg>'
};
let zTop=10;const open={};
const small=()=>innerWidth<=900||innerHeight<=600;
const topWin=()=>{let b=null;for(const k in open)if(!open[k].hidden&&(!b||+open[k].style.zIndex>+open[b].style.zIndex))b=k;return b};
function icons(){
  const un=S.inbox.filter(i=>!S.read.includes(i)).length,act=topWin();
  $('#icons').innerHTML=Object.entries(APPS).filter(([k])=>appOn(k)).map(([k,a])=>`<button class="tbi${open[k]?' run':''}${act===k?' act':''}" data-app="${k}" data-bar="1" title="${a.n}" aria-label="${a.n}">${g(k)}<em>${a.n}</em>${k==='mail'&&un?`<span class="badge">${un}</span>`:''}</button>`).join('');
  $('#tabs').textContent=act?APPS[act].w:'Bureau';
  $('#dicons').innerHTML=[['bin','Corbeille','#3a5068']].concat(Object.entries(APPS).filter(([k])=>appOn(k)).map(([k,a])=>[k,a.n,a.col])).map(([k,n,c])=>`<button class="dic" ${k==='bin'?'data-bin="1"':`data-app="${k}"`}>${g(k,c)}<em>${n}</em></button>`).join('');
  for(const k in open)open[k].classList.toggle('inact',k!==act);
}
function openApp(k,fromBar){
  let w=open[k];
  if(w&&fromBar&&!w.hidden&&topWin()===k){w.hidden=true;icons();return}
  if(!w){
    w=document.createElement('section');w.className='win';const i=Object.keys(open).length,D=$('#desk');
    w.style.left=Math.max(0,Math.min(D.clientWidth-200,(D.clientWidth-Math.min(1040,D.clientWidth-60))/2+i*34-40))+'px';
    w.style.top=Math.max(0,Math.min(D.clientHeight-120,(D.clientHeight-Math.min(660,D.clientHeight-40))/2+i*30-20))+'px';
    w.innerHTML=`<header>${g(k)}<b>${APPS[k].w}</b><span class="wc"><button data-wc="min" aria-label="Réduire">${SV.min}</button><button data-wc="max" aria-label="Agrandir">${SV.max}</button><button data-wc="close" aria-label="Fermer">${SV.x}</button></span></header><div class="wb2"></div>`;
    w.dataset.k=k;drag(w);w.addEventListener('pointerdown',()=>{if(+w.style.zIndex!==zTop)focusW(w)});
    w.querySelector('header').addEventListener('dblclick',e=>{if(!e.target.closest('button'))w.classList.toggle('max')});
    $('#wins').append(w);open[k]=w;
  }
  w.hidden=false;focusW(w);refresh(k);
}
function focusW(w){w.style.zIndex=++zTop;icons()}
function closeAll(){for(const k in open){open[k].remove();delete open[k]}$('#notif').innerHTML=''}
function refresh(k){const w=open[k];if(!w)return;const b=w.querySelector('.wb2'),st=[...b.querySelectorAll('.sc')].map(e=>e.scrollTop);APPS[k].r(b);if(!w.dataset.top)b.querySelectorAll('.sc').forEach((e,i)=>e.scrollTop=st[i]||0);delete w.dataset.top}
function refreshAll(){for(const k in open)refresh(k);if(phoneOn)rPhone();rLb();icons();hud()}
function toTop(k){if(open[k])open[k].dataset.top=1}
function drag(w){
  const h=w.querySelector('header');
  h.addEventListener('pointerdown',e=>{
    if(small()||w.classList.contains('max')||e.target.closest('button'))return;
    const sx=e.clientX-w.offsetLeft,sy=e.clientY-w.offsetTop,D=$('#desk');h.setPointerCapture(e.pointerId);
    const mv=ev=>{w.style.left=Math.max(-w.offsetWidth+140,Math.min(D.clientWidth-140,ev.clientX-sx))+'px';w.style.top=Math.max(0,Math.min(D.clientHeight-36,ev.clientY-sy))+'px'};
    const up=()=>{h.removeEventListener('pointermove',mv);h.removeEventListener('pointerup',up)};
    h.addEventListener('pointermove',mv);h.addEventListener('pointerup',up);
  });
}
function notify(k,t,s,b){
  const n=document.createElement('button');n.className='nt';n.innerHTML=`${g(k)}<div><small>${APPS[k].n} · maintenant</small><b>${esc(t)}</b><span>${esc(s)}</span></div>`;
  n.onclick=()=>{n.remove();if(b)S.sel=b,mailRd=true;openApp(k)};$('#notif').append(n);setTimeout(()=>n.remove(),5200);
}
async function showPC(boot){
  $('#hud').hidden=true;$('#say').hidden=true;$('#pc').classList.add('on');document.body.classList.add('pcon');icons();hud();R().pause?.(true);
  const bt=$('#boot'),lk=$('#lock');
  if(boot){
    bt.hidden=false;lk.hidden=true;lk.classList.remove('go');$('#lockAv').textContent=nm()[0].toUpperCase();$('#lockN').textContent=nm();
    await wait(900);bt.hidden=true;lk.hidden=false;await wait(1100);lk.classList.add('go');await wait(450);lk.hidden=true;
  }else{bt.hidden=true;lk.hidden=true}
  const un=S.inbox.filter(i=>!S.read.includes(i));
  if(un.length){const m=msg(un[0]);if(small())openApp('mail');else{notify('mail',m.f,m.s,un[0]);setTimeout(()=>{if(!open.mail)openApp('mail')},700)}}
}

/* ---- Mail ---- */
let mailRd=false,mf='in';
const COLS=['#0f6cbd','#c239b3','#038387','#ca5010','#8764b8','#498205','#da3b01','#005b70','#b146c2','#4f6bed'];
const hcol=s=>COLS[[...String(s)].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7)%COLS.length];
const ini=n=>String(n).replace(/[^A-Za-zÀ-ÿ \-]/g,'').split(/[ \-]/).filter(Boolean).map(w=>w[0]).join('').slice(0,2).toUpperCase()||'?';
const avM=(n,l)=>{const q=Object.values(P).find(p=>p.n===n&&p.av);return q?`<span class="av ph${l?' l':''}"><img src="photos/${q.av}.jpg" alt=""></span>`:`<span class="av${l?' l':''}" style="background:${hcol(n)}">${esc(ini(n))}</span>`};
const plain=t=>String(t).replace(/\[\[([^\]|]+)\|\w+\]\]/g,'$1').replace(/\s+/g,' ').trim();
const mtime=id=>{const n=[...id].reduce((a,c)=>a*17+c.charCodeAt(0)>>>0,3);return (19+n%4)+':'+String(n%60).padStart(2,'0')};
function sentList(){
  return CASES.map((c,k)=>k).filter(k=>S.case>k).reverse().map(k=>{const c=CASES[k],to=M[c.mails[0]];
    return {id:'sent'+k,f:c.cl,a:to.a,s:'Re : '+to.s,d:to.d,b:`Bonjour ${c.cl.split(' ')[0]},\n\nVoici mes conclusions.\n\n${c.q} → ${c.opts[c.ans]}\n\nToutes mes sources sont publiques ou m’ont été fournies par vous. N’hésitez pas si vous avez des questions.\n\n${nm()}`,me:1}});
}
function rMail(b){
  const un=S.inbox.filter(i=>!S.read.includes(i)).length;
  let list,title;
  if(mf==='sent'){list=sentList();title='Éléments envoyés'}
  else if(mf==='in'){list=S.inbox.map(id=>Object.assign({id},msg(id)));title='Boîte de réception'}
  else{list=[];title={star:'Favoris',draft:'Brouillons',arch:'Archive',del:'Éléments supprimés'}[mf]}
  if(!list.some(x=>x.id===S.sel))S.sel=list[0]?.id||null;
  const m=list.find(x=>x.id===S.sel);
  const fold=[['in','Boîte de réception',SV.inbox,un||''],['star','Favoris',SV.star,''],['sent','Éléments envoyés',SV.sent,''],['draft','Brouillons',SV.draft,''],['arch','Archive',SV.arch,''],['del','Éléments supprimés',SV.del,'']];
  const items=list.map((x,i)=>{const u=mf==='in'&&!S.read.includes(x.id);
    return `<button class="it${x.id===S.sel?' sel':''}${u?' u':''}" data-m="${x.id}">${avM(x.f)}<div class="tx"><div class="r1"><b>${esc(x.f)}</b><small>${i===0&&mf==='in'?mtime(x.id):esc(x.d)}</small></div><div class="sj">${esc(x.s.replaceAll('Alex',nm()))}</div><div class="pv">${x.ph?SV.clip:''}<span>${esc(plain(x.b.replaceAll('Alex',nm())).slice(0,110))}</span></div></div></button>`}).join('');
  b.innerHTML=`<div class="mail${mailRd?' rd':''}">
   <div class="mtool"><span class="new">${SV.draft}<span class="lbl">Nouveau message</span></span><button class="ic mback" data-back="1">${SV.back}<span>Retour</span></button><button class="ic" data-mt="arch">${SV.arch}<span class="lbl">Archiver</span></button><button class="ic" data-mt="del">${SV.del}<span class="lbl">Supprimer</span></button><button class="ic" data-mt="flag">${SV.flag}<span class="lbl">Signaler</span></button><span class="msr">${SV.search}Rechercher</span></div>
   <div class="mgrid">
    <nav class="mf sc"><div class="acc">${esc(nm().toLowerCase())}@pistes.fr</div>${fold.map(([k,n,ic,c])=>`<button class="${mf===k?'on':''}" data-mf="${k}">${ic}<span>${n}</span><i>${c}</i></button>`).join('')}</nav>
    <div class="ml sc"><div class="hd">${title}<small>${list.length} élément${list.length>1?'s':''}</small></div>${items||`<div class="mempty"><div>${SV.empty}<br>Aucun élément</div></div>`}</div>
    <div class="mr sc">${m?readMsg(m):`<div class="mempty"><div>${SV.empty}<br>Sélectionne un message pour le lire</div></div>`}</div>
   </div></div>`;
}
function releve(){
  const L=[['02/11','VIR SALAIRE · Y. MARCHAND','','2 140,00'],['02/11','VIR SALAIRE · L. HADDAD','','1 980,00'],['03/11','PRLV LOYER · RENNES CENTRE IMMOBILIER','1 150,00',''],['05/11','CB CARREFOUR CITY RENNES','62,40',''],
   ['06/11','[[CB SNCF CONNECT · RENNES > NANTES (A/R)|train]]','46,00',''],['07/11','[[CB JOUECLUB NANTES ATLANTIS|jouet]]','54,90',''],['07/11','CB BOULANGERIE DU CHATEAU NANTES','8,20',''],['09/11','PRLV FREE MOBILE','19,99',''],
   ['11/11','CB SNCF CONNECT · RENNES > NANTES (A/R)','46,00',''],['12/11','[[VIR SEPA ÉMIS · Y. MARCHAND → S. GARNIER · « Pour Noé 4 ans 🎂 »|garnier]]','150,00',''],['14/11','CB PHARMACIE SAINTE-ANNE RENNES','12,30',''],
   ['20/11','CB SNCF CONNECT · RENNES > NANTES (A/R)','46,00',''],['21/11','CB CREPERIE LE BOUFFAY NANTES','31,50',''],['24/11','CB RESTAURANT LE PICCADILLY RENNES','58,00',''],['27/11','CB FNAC RENNES','19,99','']];
  return `<div class="bank"><div class="bkh"><b>Banque Horizon</b><span>Relevé de compte n° 11</span></div><div class="bki"><div><small>Titulaires</small>M. Yanis MARCHAND ou Mme Lina HADDAD</div><div><small>Compte joint</small>FR76 •••• •••• •••• 4521</div><div><small>Période</small>du 01/11 au 30/11</div></div>
  <table><thead><tr><th>Date</th><th>Opération</th><th>Débit (€)</th><th>Crédit (€)</th></tr></thead><tbody>${L.map(([d,o,db,cr])=>`<tr><td>${d}</td><td>${rich(o)}</td><td>${db}</td><td>${cr}</td></tr>`).join('')}</tbody></table>
  <div class="bkf">Document transmis par Mme Lina Haddad, cotitulaire du compte. Aucune donnée n’a été obtenue sans son accord.</div></div>`;
}
function readMsg(m){
  const me=m.me,from=me?nm():m.f,addr=me?nm().toLowerCase()+'@pistes.fr':m.a,to=me?`${m.f} <${m.a}>`:'moi';
  return `<div class="rb"><button data-back="1" class="mback">${SV.back}Retour</button><button data-rep="1">${SV.reply}Répondre</button><button data-mt="fwd">${SV.fwdm}Transférer</button><button data-mt="arch">${SV.arch}Archiver</button><button data-mt="del">${SV.del}Supprimer</button></div>
  <div class="ms"><h2>${esc(m.s.replaceAll('Alex',nm()))}</h2>
  <div class="snd">${avM(from,1)}<div class="who"><b>${esc(from)}</b> <span>&lt;${esc(addr)}&gt;</span><small>À : ${esc(to)}</small></div><time>${esc(m.d)} · ${mtime(m.id)}</time></div>
  ${m.c!=null&&CASES[m.c]?.dif?`<div class="difl"><span class="difb d-${norm(CASES[m.c].dif)}">${esc(CASES[m.c].dif)}</span> Durée estimée : ${esc(CASES[m.c].dur)}</div>`:''}
  <div class="body">${rich(m.b.replaceAll('Alex',nm()))}</div>
  ${m.ph?`<div class="att">${SV.img}<div><b>IMG_${2000+num(m.ph)%8000}.jpg</b><small>${(1+num(m.ph)%30/10).toFixed(1).replace('.',',')} Mo · pièce jointe</small></div></div>${photo(m.ph)}`:''}${m.doc==='releve'?`<div class="att">${SV.clip}<div><b>Releve_compte_joint_novembre.pdf</b><small>184 Ko · pièce jointe</small></div></div>${releve()}`:''}
  ${m.c!=null?report(m.c):''}</div>`;
}
function report(k){
  const c=CASES[k];
  if(S.case>k)return `<div class="done">${SV.ok}Rapport envoyé. Affaire classée.</div>`;
  if(c.qs)return reportQ(k);
  const pr=S.clues.filter(x=>CL[x].c===k),to=M[c.mails[0]],rp=S.rp?.[k],sel=(v,x)=>rp&&String(rp[v])===String(x)?' selected':'',cls=v=>!rp||rp[v]==null?'':rp[v]?' ok':' bad',st=(v,okT,badT)=>!rp||rp[v]==null?'':rp[v]?`<span class="rst ok">✓ ${okT}</span>`:`<span class="rst bad">✗ ${badT}</span>`;
  return `<form class="rep" data-c="${k}" id="repF"><div class="rh"><span>À : <b>${esc(c.cl)}</b> &lt;${esc(to.a)}&gt;</span><span>Objet : <b>Re : ${esc(to.s)}</b></span></div><div class="rbd"><h3>Ton rapport</h3>
   <label for="rA">${inner(c.q)}</label><select id="rA" class="${cls('ra')}"><option value="">Choisir…</option>${c.opts.map((o,i)=>`<option value="${i}"${sel('a',i)}>${esc(o)}</option>`).join('')}</select>${st('ra','Conclusion validée','Le client n’est pas convaincu')}
   ${c.proof?`<label for="rP">Preuve principale <small>(l’indice du Carnet qui démontre ta conclusion)</small></label><select id="rP" class="${cls('rp')}"><option value="">${pr.length?'Choisir un indice du carnet…':'Aucun indice noté pour l’instant'}</option>${pr.map(x=>`<option value="${x}"${sel('p',x)}>${esc(CL[x].t)}</option>`).join('')}</select>${st('rp','Preuve validée','Cette preuve ne suffit pas')}`:''}
   ${c.proof2?`<label for="rP2">Preuve complémentaire <small>(un indice trouvé hors de Flux : sur le web avec Trouvo, ou sur Plans)</small></label><select id="rP2" class="${cls('rp2')}"><option value="">${pr.length?'Choisir un autre indice…':'Aucun indice noté pour l’instant'}</option>${pr.map(x=>`<option value="${x}"${sel('p2',x)}>${esc(CL[x].t)}</option>`).join('')}</select>${st('rp2','Deuxième source validée','Il faut un indice trouvé hors de Flux (Trouvo ou Plans)')}`:''}
   ${rp?.msg?`<div class="rhelp"><b>${esc(rp.who||c.cl)} :</b> ${esc(rp.msg)}</div>`:''}
   <button class="pbtn">${SV.send}Envoyer le rapport</button>
   <div class="note">Prime : ${euro(prize(k))}${prize(k)<CASES[k].reward?' (réduite par les indices)':''}</div></div></form>`;
}
function reportQ(k){
  const c=CASES[k],pr=S.clues.filter(x=>CL[x].c===k),to=M[c.mails[0]],rp=S.rp?.[k];
  const cls=i=>!rp?.qr?'':rp.qr[i]?' ok':' bad',st=i=>!rp?.qr?'':rp.qr[i]?'<span class="rst ok">✓ Validé</span>':'<span class="rst bad">✗ À revoir</span>';
  const qh=c.qs.map((q,i)=>{const v=rp?.qa?.[i]??'';return `<label for="rQ${i}">${i+1}. ${esc(q.q)}</label>`+(q.opts?`<select id="rQ${i}" class="${cls(i)}"><option value="">Choisir…</option>${q.opts.map((o,j)=>`<option value="${j}"${String(v)===String(j)?' selected':''}>${esc(o)}</option>`).join('')}</select>`:`<input id="rQ${i}" class="rqi${cls(i)}" value="${esc(v)}" placeholder="${esc(q.ph||'Ta réponse')}" autocomplete="off" spellcheck="false">`)+st(i)}).join('');
  return `<form class="rep" data-c="${k}" id="repF"><div class="rh"><span>À : <b>${esc(c.cl)}</b> &lt;${esc(to.a)}&gt;</span><span>Objet : <b>Re : ${esc(to.s)}</b></span></div><div class="rbd"><h3>Ton rapport <span class="difb d-${norm(c.dif)}">${esc(c.dif)}</span></h3><p class="hint">Réponses à taper toi-même : pas de liste où piocher. Les majuscules et les accents ne comptent pas.</p>
   ${qh}
   ${c.proof?`<label for="rP">Preuve <small>(l’indice du Carnet qui démontre tout le reste)</small></label><select id="rP" class="${!rp||rp.rp==null?'':rp.rp?' ok':' bad'}"><option value="">${pr.length?'Choisir un indice du carnet…':'Aucun indice noté pour l’instant'}</option>${pr.map(x=>`<option value="${x}"${rp?.p===x?' selected':''}>${esc(CL[x].t)}</option>`).join('')}</select>${!rp||rp.rp==null?'':rp.rp?'<span class="rst ok">✓ Preuve validée</span>':'<span class="rst bad">✗ Cette preuve ne suffit pas</span>'}`:''}
   ${rp?.msg?`<div class="rhelp"><b>${esc(c.cl)} :</b> ${esc(rp.msg)}</div>`:''}
   <button class="pbtn">${SV.send}Envoyer le rapport</button>
   <div class="note">Prime : ${euro(prize(k))}${prize(k)<CASES[k].reward?' (réduite par les indices)':''}</div></div></form>`;
}
const prize=k=>Math.round(CASES[k].reward*(1-.1*Math.max(0,(S.hints[k]||0)-(S.hfree?.[k]||0))));
function winCase(k){const c=CASES[k];
    const gain=prize(k);S.money+=gain;S.xp+=100;S.rep=Math.min(5,S.rep+(c.rep||1));S.case=k+1;
    S.inbox.unshift('ok'+k);S.sel='ok'+k;mailRd=true;mf='in';
    track('affaire-'+(k+1)+'-resolue');if(S.case>=CASES.length)track('jeu-termine');save();toast(`Affaire résolue ! +${euro(gain)}, +100 XP`);
    if(Object.values(TOOLS).some(t=>t.lvl===lvl()))toast('Niveau '+lvl()+' atteint ! De nouveaux outils t’attendent sur ton téléphone.');
    setTimeout(()=>toast(S.case<CASES.length?'Affaire classée. Lève-toi pour souffler un peu.':'Dernière affaire résolue ! Lève-toi.'),900);
}
function failFx(k){
    const hk='h'+k;let hint=false;if(M[hk]&&!S.inbox.includes(hk)){S.inbox.splice(1,0,hk);hint=true}
    track('rapport-faux-'+(k+1));save();refreshAll();
    const F=$('#repF');if(F){F.classList.remove('shake');void F.offsetWidth;F.classList.add('shake');F.querySelector('.rhelp')?.scrollIntoView({block:'nearest',behavior:'smooth'})}
    try{navigator.vibrate?.([70,50,70])}catch(e){}AU.buzz();
    if(hint)setTimeout(()=>toast('Nadia t’a envoyé un coup de pouce gratuit (dans ta boîte mail)'),700);
}
function submitQ(f,k,c){
  const qa=c.qs.map((q,i)=>f.querySelector('#rQ'+i).value.trim()),p=f.querySelector('#rP')?.value;
  if(qa.some(v=>v==='')){toast('Réponds à toutes les questions');return}
  if(c.proof&&!p){toast('Choisis une preuve dans ton carnet');return}
  const qr=c.qs.map((q,i)=>q.opts?+qa[i]===q.ans:q.ans.map(norm).includes(norm(qa[i]))),rpOk=!c.proof||c.proof.includes(p);
  S.rp=S.rp||{};S.rp[k]={qa,qr,p,rp:qr.every(x=>x)?rpOk:null};
  if(qr.every(x=>x)&&rpOk){winCase(k);refreshAll();return}
  const r=S.rp[k],bad=qr.findIndex(x=>!x);
  if(bad===0)S.rep=Math.max(0,S.rep-1);
  r.msg=bad>=0?c.qs[bad].no+(bad===0?' (Réputation −1)':''):c.need;
  failFx(k);
}
function submit(f){
  const k=+f.dataset.c,c=CASES[k];if(c.qs)return submitQ(f,k,c);
  const a=f.querySelector('#rA').value,p=f.querySelector('#rP')?.value,p2=f.querySelector('#rP2')?.value;
  if(a===''){toast('Choisis une réponse');return}
  if(c.proof&&!p){toast('Choisis une preuve dans ton carnet');return}
  if(c.proof2&&!p2){toast('Choisis aussi une preuve complémentaire');return}
  if(c.proof2&&p===p2){toast('Choisis deux indices différents');return}
  const inP=x=>!!c.proof?.includes(x),inP2=x=>!!c.proof2?.includes(x);
  /* une seule règle, utilisée pour le vert/rouge ET pour la validation */
  const right=+a===c.ans,proved=!c.proof||inP(p)||inP2(p),proved2=!c.proof2||inP2(p2)||(inP(p2)&&inP2(p));
  S.rp=S.rp||{};S.rp[k]={a,p,p2,ra:right,rp:c.proof&&right?proved:null,rp2:c.proof2&&right?proved2:null};
  if(right&&proved&&proved2){winCase(k);
  }else{
    const r=S.rp[k];
    if(k===3){r.who='Nadia';r.msg='Installer une appli espion ou deviner le mot de passe de quelqu’un sans son accord, c’est illégal. On ne fait jamais ça. Choisis une autre réponse pour Dorian.'}
    else if(!right){S.rep=Math.max(0,S.rep-1);r.msg='Je ne suis pas sûr(e) que ce soit ça, certains détails ne collent pas. Revérifiez les dates et les lieux. (Réputation −1)'}
    else if(!r.rp){r.msg='Je crois que vous avez raison sur la personne, mais cette preuve ne suffit pas. '+c.need}
    else{r.msg='Votre preuve principale est solide, mais je ne veux pas tout baser sur Flux. '+c.need2}
    failFx(k);return;
  }
  refreshAll();
}

/* ---- Navigateur + Flux ---- */
let fq='',fp=null,fBack=[],fFwd=[],fLoad=false,fTab='pub',lbS=null;const fFol=new Set();
const avail=()=>Object.keys(P).filter(h=>P[h].c<=Math.max(S.arrived,0));
function av(h,big){const p=P[h];if(p?.del||h==='Compte supprimé')return `<span class="av${big?' xl':''}" style="background:#c4c4cc">?</span>`;if(!p)return `<span class="av${big?' xl':''}" style="background:${hcol(h)}">${esc(h.replace(/[^a-z]/gi,'').slice(0,1).toUpperCase())}</span>`;
  return p.av?`<span class="av ph${big?' xl':''}"><img src="photos/${p.av}.jpg" alt="" loading="lazy"></span>`:`<span class="av${big?' xl':''}" style="background:${p.col}">${esc(ini(p.n))}</span>`}
function cmts(cm){
  if(!cm||!cm.length)return '';
  return `<div class="cms"><div class="cmh">${cm.length} commentaire${cm.length>1?'s':''}</div>${cm.map(([w,t,l],i)=>{const q=P[w]&&!P[w].del?P[w]:null;if(P[w]?.del)w='Compte supprimé';
    return `<div class="cm">${av(w)}<div class="cb"><div class="bub"><b ${q?`class="men" role="link" tabindex="0" data-h="${w}"`:''}>${esc(q?q.n:w)}</b>${q||w==='Compte supprimé'?'':`<small> @${esc(w)}</small>`}<div>${rich(t)}</div></div><div class="cmf"><span>${['2 h','5 h','1 j','2 j','3 j'][(i*2+t.length)%5]}</span><span>J’aime${l?` · ${l}`:''}</span><span>Répondre</span></div></div></div>`}).join('')}
    <div class="cmi"><span class="av me" style="background:${hcol(nm())}">${esc(ini(nm()))}</span><span class="fake">Écrire un commentaire…</span></div></div>`;
}
const num=h=>[...h].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7);
const kfmt=n=>n>=1000?(n/1000).toFixed(1).replace('.',',')+' k':String(n);
function fNav(to){fBack.push(fp);fFwd=[];fp=to;fTab='pub';fLoad=true;toTop('flux')}
function media(h){const p=P[h],out=[],seen=new Set(),add=(img,cap,ph)=>{if(img&&!seen.has(img+(ph||''))){seen.add(img+(ph||''));out.push({img,cap,ph})}};
  if(p.ph)add(PH[p.ph].img,PH[p.ph].cap,p.ph);
  p.posts.forEach(([d,t,o])=>{if(o?.ph)add(PH[o.ph].img,PH[o.ph].cap,o.ph)});
  (p.med||[]).forEach(([img,cap])=>{seen.delete(img);add(img,cap+' — publiée par @'+h)});
  if(p.av&&!out.some(m=>m.img===p.av))add(p.av,'Photo de profil de @'+h);
  if(p.cv&&!out.some(m=>m.img===p.cv))add(p.cv,'Photo de couverture de @'+h);
  return out}
function rLb(){let e=$('#lb');if(!lbS){e?.remove();return}
  const [h,i]=lbS,m=media(h)[i];if(!m){lbS=null;e?.remove();return}
  if(!e){e=document.createElement('div');e.id='lb';$('#desk').appendChild(e)}
  const n=media(h).length;
  e.innerHTML=`<div class="lbx sc"><div class="lbt"><span>${av(h)}<b>@${esc(h)}</b></span><span class="hint">${+i+1} / ${n}</span><button data-lbn="-1" aria-label="Précédente" ${i>0?'':'disabled'}>‹</button><button data-lbn="1" aria-label="Suivante" ${i<n-1?'':'disabled'}>›</button><button data-lbx="1" aria-label="Fermer">✕</button></div>${m.ph?photo(m.ph):`<div class="ph"><div class="img"><img src="photos/${m.img}.jpg" alt=""></div><div class="cap">${rich(m.cap)}</div></div>`}</div>`}
function rFlux(b){
  if(bt==='web')return rWeb(b);
  const q=fq.trim().toLowerCase().replace(/^@/,'');
  const url=fp==='__dm'?'<span>flux.social<em>/messages</em></span>':fp?.startsWith('__dm:')?`<span>flux.social<em>/messages/t/${esc(DMS[fp.slice(5)].w)}</em></span>`:fp==='__credits'?'<span>flux.social<em>/a-propos/credits-photos</em></span>':fp&&P[fp]?`<span>flux.social<em>/@${esc(fp)}</em></span>`:q?`<span>flux.social<em>/recherche?q=${esc(encodeURIComponent(q))}</em></span>`:'<span>flux.social</span>';
  const tt=fp?.startsWith('__dm')?`Messages${dmUnread()?' ('+dmUnread()+')':''} · Flux`:fp==='__credits'?'Crédits photos · Flux':fp&&P[fp]?`${esc(P[fp].n)} (@${esc(fp)}) · Flux`:'Flux · Accueil';
  let h=`<div class="brw">${btabs()}
  <div class="bnav"><button data-nav="back" aria-label="Précédent" ${fBack.length?'':'disabled'}>${SV.back}</button><button data-nav="fwd" aria-label="Suivant" ${fFwd.length?'':'disabled'}>${SV.fwd}</button><button data-nav="rel" aria-label="Actualiser">${SV.rel}</button><div class="url">${SV.lockI}${url}</div></div>
  <div class="bp sc${fLoad?' ld':''}"><div class="fnav"><button class="lgo" data-home="1">flux</button><input id="fq" type="search" placeholder="Rechercher sur Flux" value="${esc(fq)}" aria-label="Rechercher sur Flux"><button class="dmbtn${fp?.startsWith('__dm')?' on':''}" data-dmhome="1" aria-label="Messages"><svg viewBox="0 0 24 24"><path d="M12 3.5c-4.9 0-8.5 3.5-8.5 7.9 0 2.4 1.1 4.6 2.9 6l-.4 3.1 3-1.5c.9.3 2 .4 3 .4 4.9 0 8.5-3.5 8.5-7.9S16.9 3.5 12 3.5z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M7.5 13.5l3-3.2 2.3 2 3.7-2.8-3 3.3-2.3-2z" fill="currentColor"/></svg>${dmUnread()?`<i>${dmUnread()}</i>`:''}</button><span class="av me" style="background:${hcol(nm())}">${esc(ini(nm()))}</span></div><div class="fcol${fp?.startsWith('__dm')?' dmc':''}">`;
  fLoad=false;
  if(fp==='__dm'){h+=rDMList()}
  else if(fp?.startsWith('__dm:')){h+=rDM(fp.slice(5))}
  else if(fp==='__credits'){
    h+=`<div class="fcard pad cred"><h4>Crédits photos</h4><p class="hint">Toutes les photos du jeu sont des photos réelles sous licence libre, hébergées sur Wikimedia Commons. Les personnes et les comptes du jeu sont fictifs : les photos n’ont aucun lien avec les auteurs ni avec les lieux réels.</p>${PHC.map(([k,f,a,l,u])=>`<a class="crl" href="${u}" target="_blank" rel="noopener"><img src="photos/${k}.jpg" alt="" loading="lazy"><span><b>${esc(f)}</b><small>${esc(a)} · ${esc(l)}</small></span></a>`).join('')}</div>`;
  }else if(fp&&P[fp]&&P[fp].del){
    h+=`<div class="fcard pad gone"><div class="gi">?</div><h3>Ce compte n’existe plus</h3><p class="hint">Le lien que vous avez suivi est peut-être rompu, ou le compte @${esc(fp)} a été supprimé.</p><button class="pbtn" data-home="1">Retour à l’accueil</button></div>`;
  }else if(fp&&P[fp]){
    const p=P[fp],nh=num(fp),fol=fFol.has(fp);
    h+=`<div class="fcard"><div class="cover${p.cv?' img':''}" style="--c:${p.col}">${p.cv?`<img src="photos/${p.cv}.jpg" alt="">`:''}</div><div class="prf"><div class="top">${av(fp,1)}<span class="pbt">${(()=>{const dk=dmOn().find(k=>DMS[k].w===fp&&DMS[k].q);return dk?`<button class="fmsg" data-dmo="${dk}">Message</button>`:''})()}<button class="fol${fol?' on':''}" data-fol="${fp}">${fol?'Abonné':'Suivre'}</button></span></div>
     <h2>${esc(p.n)}</h2><div class="hd">@${esc(fp)}</div><div class="bio">${rich(p.bio)}</div>
     <div class="stats"><span><b>${p.posts.length}</b> publications</span><span><b>${kfmt((nh%900)+40+(fol?1:0))}</b> abonnés</span><span><b>${(nh%300)+20}</b> abonnements</span></div></div>
     <div class="ftabs">${[['pub','Publications'],['rep','Réponses'],['med','Médias']].map(([k,l])=>`<button data-ft="${k}" class="${fTab===k?'on':''}">${l}</button>`).join('')}</div></div>`;
    if(fTab==='med'){const md=media(fp);
      h+=`<div class="fcard pad"><div class="medg">${md.map((m,i)=>`<button class="mth" data-lb="${fp}|${i}" aria-label="Voir la photo"><img src="photos/${m.img}.jpg" alt="" loading="lazy"></button>`).join('')}</div>${md.length?'':'<p class="hint">Aucun média.</p>'}</div>`;
    }else if(fTab==='rep'){const rp=[];for(const [hh,q] of Object.entries(P))if(avail().includes(hh))q.posts.forEach(([d,t,o])=>o?.cm?.forEach(([w,ct])=>{if(w===fp&&hh!==fp)rp.push([hh,d,t,ct])}));
      h+=rp.length?rp.map(([hh,d,t,ct])=>`<article class="fcard post"><div class="rto">En réponse à <span class="men" role="link" tabindex="0" data-h="${hh}">@${hh}</span> · ${esc(d)}</div><div class="qt">${av(hh)}<div><b>${esc(P[hh].n)}</b><div>${rich(t)}</div></div></div><div class="ph-h">${av(fp)}<div><b>${esc(p.n)}</b><br><small>@${esc(fp)}</small></div></div><div class="pt">${rich(ct)}</div></article>`).join(''):`<div class="fcard pad"><p class="hint" style="margin:0">@${esc(fp)} n’a répondu à aucune publication publique.</p></div>`;
    }else{
    if(p.ph)h+=`<div class="fcard pad">${photo(p.ph)}</div>`;
    h+=p.posts.map(([d,t,o],i)=>`<article class="fcard post"><div class="ph-h">${av(fp)}<div><b>${esc(p.n)}</b><br><small>@${esc(fp)} · ${esc(d)}</small></div><span class="dots">···</span></div><div class="pt">${rich(t)}</div>${o?.ph?photo(o.ph):''}<div class="acts"><span>${SV.cmt}${o?.cm?.length||0}</span><span>${SV.rep}${(nh+i*7)%12}</span><span>${SV.heart}${(nh+i*37)%140+3}</span><span>${SV.share}</span></div>${cmts(o?.cm)}</article>`).join('');
    }
    if(fTab==='pub'&&p.arch){
      if(!S.tools.includes('arch'))h+=`<button class="tbtn lock farch" data-shop="1">Publications supprimées ? Outil requis : Archives (à acheter sur ton téléphone)</button>`;
      else if(!S.rev.includes(fp+':arch'))h+=`<button class="pbtn farch" data-arch="${fp}">Archives : chercher les publications supprimées</button>`;
      else h+=p.arch.map(([d,t])=>`<article class="fcard post del"><div class="d">${esc(d)} · supprimée, retrouvée dans les archives publiques</div><div class="pt">${rich(t)}</div></article>`).join('');
    }
  }else{
    const list=avail().filter(x=>q?(x.includes(q)||P[x].n.toLowerCase().includes(q)):S.seen.includes(x));
    if(q)h+=`<div class="fcard"><div class="fcard pad" style="border:0;margin:0"><h4>Résultats pour « ${esc(fq.trim())} »</h4></div>${list.map(x=>`<button class="pl" data-h="${x}">${av(x)}<span><b>${esc(P[x].n)}</b><br><small>@${x}</small></span><span class="fl">Voir</span></button>`).join('')||'<p class="hint" style="padding:0 16px 14px">Aucun résultat.</p>'}</div>`;
    else h+=`<div class="fcard pad"><h4>Bienvenue sur Flux</h4><p class="hint" style="margin:0">${S.seen.length?'Tape un nom ou un @pseudo dans la barre de recherche pour trouver un profil public.':'Clique sur un @pseudo dans un mail, ou tape un nom dans la barre de recherche.'}</p></div>${list.length?`<div class="fcard"><div class="fcard pad" style="border:0;margin:0"><h4>Consultés récemment</h4></div>${list.map(x=>`<button class="pl" data-h="${x}">${av(x)}<span><b>${esc(P[x].n)}</b><br><small>@${x}</small></span><span class="fl">Voir</span></button>`).join('')}</div>`:''}`;
  }
  h+=`<div class="ffoot">Flux © 2026 · <button data-cred="1">Crédits photos</button> · Confidentialité · Conditions</div>`;
  b.innerHTML=h+'</div></div></div>';
  if(dmScroll){dmScroll=false;requestAnimationFrame(()=>{const e=b.querySelector('.bp.sc');if(e)e.scrollTop=e.scrollHeight})}
  const i=b.querySelector('#fq');i.oninput=()=>{fq=i.value;if(fp){fBack.push(fp);fFwd=[]}fp=null;const pos=i.selectionStart;rFlux(b);const j=b.querySelector('#fq');j.focus();j.setSelectionRange(pos,pos)};
}
function profile(h){bt='flux';if(fp!==h)fNav(h);fq='';if(!S.seen.includes(h))S.seen.unshift(h);save();openApp('flux')}



/* ================= MESSAGES PRIVÉS (Flux) =================
   sh : conversation transférée par son propriétaire (lecture seule). a = propriétaire (à droite), b = l'autre.
   q  : conversation que le joueur peut ouvrir lui-même avec un témoin : [question, [réponses]]. */
const DMS={
 ines:{c:0,w:'ombre_du_7',o:'ines.mrx',sh:'Inès Moreau',st:'Actif il y a 4 min',end:'Vu dim. 13 déc.',m:[
  ['d','Jeu. 3 déc., 23:12'],['b','Joli pull bleu ce soir.'],['a','Qui êtes-vous ?'],['a','Comment vous savez ça ??'],['b','Tu ne tires jamais tes rideaux. 2e étage, fenêtre de gauche.'],
  ['d','Sam. 5 déc., 22:47'],['b','Ton ex a toujours ses affaires chez toi ? Le carton, dans l’entrée.'],['a','Hugo c’est toi ? C’est pas drôle du tout.'],['b','Hugo est bien trop loin pour voir quoi que ce soit 😉'],
  ['d','Mar. 8 déc., 23:30'],['b','Tu as encore oublié d’arroser ton ficus.'],['b','[[Tu sais, tu m’as déjà dit non une fois. Pas deux.|refus]]'],['a','Je ne comprends rien. Laissez-moi tranquille.',{r:''}],
  ['d','Dim. 13 déc., 00:05'],['b','Mon chat t’aime bien, lui. Il te regarde tous les soirs depuis le rebord.'],['a','J’ai porté plainte.']]},
 margaux:{c:0,w:'margaux.b',st:'Actif il y a 2 h',q:[
  ['Bonjour Margaux, je suis enquêteur. Inès m’a demandé de l’aide à propos du compte @ombre_du_7. Je peux vous poser quelques questions ?',['Oui bien sûr !! Elle m’en a parlé, c’est horrible 😰','Désolée pour le délai, il est 16 h ici, je suis au studio.']],
  ['Où êtes-vous en ce moment ?',['À Montréal, en stage jusqu’au 21 décembre. Je suis partie le 30 novembre.','Je peux vous envoyer ma carte d’embarquement si vous voulez 😅']],
  ['Est-ce que quelqu’un a été repoussé par Inès ces derniers mois ?',['Hmm… oui. En octobre.','[[Théo, le voisin d’en face. Il l’a invitée à dîner deux fois, elle a dit non. Il l’a très mal pris.|theonon]]','Il ne lui disait plus bonjour. Et puis d’un coup il est redevenu adorable, il l’a même aidée à monter son canapé. Sur le moment j’ai trouvé ça mignon.']],
  ['Et Hugo, son ex ?',['Hugo ? Non. Il est à Lyon, nouveau boulot, il a même une copine je crois.','Il a laissé un carton chez elle, c’est tout. N’importe qui qui regarde chez elle peut le voir dans l’entrée…']]]},

 atelier:{c:1,w:'atelier_saveurs',st:'Répond en général en 1 h',q:[
  ['Bonjour, est-ce qu’un certain Julien Roche suit vos cours le jeudi soir ?',['Bonjour ! Désolés, nous ne communiquons aucune information sur nos élèves 🙂']],
  ['Je travaille pour son épouse. Elle s’inquiète beaucoup de ses absences.',['Ah…','😅','Disons simplement que votre cliente n’a AUCUNE raison de s’inquiéter. Mais si vous pouviez attendre le 19 avant de lui dire quoi que ce soit, ce serait gentil 🤫']]]},
 camille:{c:1,w:'camille.ptn',st:'Actif il y a 35 min',q:[
  ['Bonjour Camille, vous connaissez Julien Roche ?',['Julien de l’atelier ? Oui, on est binômes le jeudi 😄','Il est nul en découpe mais il progresse. Pourquoi ?']],
  ['Je travaille pour sa femme. Elle pense qu’il la trompe le jeudi soir.',['QUOI 😂','Non non non. Il ne parle que d’elle, c’en est presque gênant.','[[Il prépare un dîner pour leurs 10 ans, il nous saoule avec ça depuis un mois 😅|camille]]','Par contre dites-lui rien avant le 19 hein, il me tuerait 🤫']],
  ['Pourquoi « À jeudi 😉🔪 » sous sa publication ?',['Haha, c’est notre blague de l’atelier : il s’est coupé le doigt le premier jour 🔪','Vu de l’extérieur ça fait louche, je reconnais 😬']]]},
 pulse:{c:1,w:'gym_pulse',st:'Répond en général en 1 jour',q:[
  ['Bonjour, un adhérent, Julien Roche, est-il venu à la salle un jeudi soir ce mois-ci ?',['Bonjour ! Nous ne donnons pas d’informations sur nos adhérents, désolés 🙏','Mais pour info, la salle est fermée tous les jeudis soir de décembre pour travaux 🔧']]]},

 lina:{c:2,w:'yanis.mrc',o:'lina.hdd',sh:'Lina Haddad',st:'',blk:1,m:[
  ['d','Ven. 4 déc., 18:02'],['b','Je pars chez ma mère ce week-end, elle va pas bien 😔'],['a','Encore ? Ça fait deux week-ends sur quatre…'],['a','Je peux venir avec toi cette fois ? J’aimerais tellement la rencontrer'],['b','Non, elle est pas prête à rencontrer quelqu’un. Bientôt, promis ❤️'],
  ['d','Lun. 14 déc., 12:30'],['a','3 ans aujourd’hui ❤️❤️❤️'],['b','3 ans… merci pour tout Lina.'],['a','« Merci pour tout » ? On dirait un adieu 😂'],['b','Haha non. Ce soir 20 h, resto ❤️',{r:'❤️'}],
  ['d','Mar. 15 déc., 18:47'],['a','Yanis ?? Où sont tes affaires ?'],['a','L’appart est à moitié vide'],['a','Réponds-moi stp'],['s','Ce compte n’existe plus.']]},
 nour:{c:2,w:'nour.bk',st:'Actif il y a 5 min',q:[
  ['Bonjour Nour, je travaille pour Lina. Vous connaissiez bien Yanis ?',['Trois ans que je le voyais toutes les semaines…','Et en fait je le connaissais pas du tout, apparemment 😶','Il était adorable avec Lina. Sauf qu’il disparaissait un week-end sur deux, « chez sa mère à Nantes ».']],
  ['Vous avez déjà rencontré sa mère ?',['Jamais. Personne. Lina non plus.','[[Une fois, je l’ai entendu au téléphone dire « papa arrive bientôt, mon grand ». Il m’a dit que c’était son filleul.|filleul]]','Sur le coup j’ai trouvé ça mignon. Maintenant ça me glace.']]]},
 immo:{c:2,w:'immo_rennes',st:'Répond en général en 1 jour',q:[
  ['Bonjour, je travaille pour Mme Haddad, cotitulaire du bail rue Saint-Michel. M. Marchand a-t-il donné son congé ?',['Bonjour. Nous ne communiquons pas d’informations personnelles sur nos locataires, ni de nouvelle adresse.','Nous pouvons en revanche confirmer à la cotitulaire du bail que [[le préavis de M. Marchand a été envoyé le 13 novembre|preavis]].','Mme Haddad peut nous appeler pour la suite, le bail reste valable pour elle.']]]},
 dorian:{c:3,w:'emma.lrt',o:'dorian.f',sh:'Dorian Faure',st:'Actif il y a 3 j',end:'Distribué',m:[
  ['d','Lun. 14 déc., 22:41'],['a','T’es où ?'],['a','Tu réponds plus ?'],['b','À l’atelier de l’école, je t’ai dit, rendu le 22 😵'],['a','Avec qui ?'],['b','Toute la promo. On est 30.'],['a','T’as mis 14 min à répondre.'],
  ['d','Mar. 15 déc., 02:12'],['b','[[Dorian je t’aime mais j’ai besoin de bosser. Je mets mon téléphone en avion jusqu’au rendu. On se voit le 22 ❤️|emma2]]'],
  ['d','Mer. 16 déc., 23:55'],['a','Pourquoi ton téléphone est éteint'],['a','Réponds'],['a','Je sais que tu me caches quelque chose']]},
 maman:{c:4,w:'martine.vrn',st:'Actif il y a 1 j',q:[
  ['Bonjour Madame, je travaille avec Nathan, le compagnon de Chloé. Chloé était-elle chez vous le week-end du 12 ?',['Bonjour Monsieur. Non hélas.','[[Elle devait venir déjeuner le samedi mais elle a annulé, à cause d’un séminaire à Lyon.|maman]]','Il y a un souci avec Chloé ? Nathan est un garçon tellement gentil…']]]},
 mireille:{c:5,w:'mireille.d',st:'Actif il y a 3 h',q:[
  ['Bonjour Madame, vous avez été en contact avec @cpt.richard ?',['Oui. En septembre.','Il m’a écrit tous les jours pendant deux mois. Les mêmes mots doux que je vois sous ses publications aujourd’hui.','Et puis il m’a demandé 1 500 € de « frais de douane » pour venir me voir.']],
  ['Vous lui avez envoyé l’argent ?',['[[Oui. 1 500 €. Je n’ai plus jamais eu de nouvelles, et le compte qu’il utilisait a disparu.|mireille]]','Dites à cette dame que ce n’est pas de sa faute. Il est très doué. J’ai porté plainte, et je n’ai plus honte d’en parler.']]]},
 zoe:{c:6,w:'zoe.ill',st:'Actif il y a 10 min',q:[
  ['Bonjour Zoé, je travaille pour Clara, la sœur de Léa. Vous savez où est Léa ?',['Elle va bien, rassurez Clara 🙏','Elle m’a fait promettre de ne rien dire, elle voulait vraiment couper avec tout.']],
  ['Clara est très inquiète. Vous pouvez juste m’orienter ?',['Bon… je ne vous ai rien dit.','Elle m’a montré des photos d’un phare et d’une citadelle, sur une île. Elle était si contente d’avoir été prise.','Chamonix c’était son rêve, mais c’est hors de prix. Là c’est une résidence gratuite pour les artistes.']]]},
 lucie:{c:4,w:'lucie.bureau',st:'Actif il y a 20 min',q:[
  ['Bonjour Lucie, le séminaire de Lyon de ce week-end a-t-il bien eu lieu ?',['Bonjour ! Non, annulé cette année, budget coupé 😬','Pourquoi, c’est pour la boîte ?']],
  ['Chloé Vernet était censée y aller.',['Chloé ? Elle a posé son vendredi et son lundi…','Elle m’a dit « soleil et farniente ». J’ai pensé qu’elle partait avec son copain.','Je préfère ne pas m’en mêler, désolée.']]]},
 nathan:{c:4,w:'chloe.vrn',o:'nathan.grd',sh:'Nathan Girard',st:'Actif il y a 1 h',end:'Vu dim. 13 déc.',m:[
  ['d','Ven. 11 déc., 07:58'],['a','Bon séminaire mon cœur ❤️'],['b','Merci ! Grosse journée, je vais pas beaucoup répondre 😘'],
  ['d','Sam. 12 déc., 19:10'],['a','Tu fais quoi ce soir ?'],['b','Dîner d’équipe, rien de fou'],['b','',{ph:'nice'}],['b','Vue de mon hôtel 😍'],['a','Il fait beau à Lyon ! Ici il pleut depuis ce matin'],['b','😅 coup de chance'],
  ['d','Dim. 13 déc., 11:20'],['a','Tu rentres à quelle heure ?'],['b','Train à 18 h. Bisous'],['a','Je t’attends à la gare ?'],['b','Non t’embête pas, je prends un taxi']]},

 odette:{c:5,w:'cpt.richard',o:'odette.lmr',sh:'Odette Lemaire (avec son accord, via Paul)',st:'Actif il y a 6 min',end:'Vu',m:[
  ['d','Mar. 20 oct., 21:03'],['b','Bonjour belle Odette. Votre sourire sur votre photo a illuminé ma journée en mer 🌊'],['a','Oh merci ! Vous êtes marin ?'],['b','Capitaine au long cours, ma chère. Veuf depuis 4 ans. La mer est bien solitaire.'],
  ['d','Jeu. 12 nov., 22:41'],['b','Je n’ai jamais ressenti ça pour personne depuis ma femme.'],['a','Moi non plus Richard ❤️'],['a','Quand pourrons-nous nous voir ? Un appel vidéo peut-être ? Mon petit-fils m’a montré comment faire.'],['b','[[La connexion du navire ne permet pas la vidéo, ma douce. Bientôt.|video]]'],
  ['d','Lun. 14 déc., 20:16'],['b','Ma douce, terrible nouvelle. Le port bloque mon débarquement tant que je n’ai pas payé une taxe de 2 000 €.'],['b','Mon salaire est bloqué par la compagnie jusqu’en janvier. Tu es la seule en qui j’ai confiance.'],['b','[[Surtout n’en parle à personne. Ta famille ne comprendrait pas notre amour.|secret]]'],['a','Je vais voir la banque demain matin.',{r:'❤️'}],['b','Fais vite mon amour, le bateau repart le 22 ⚓']]},
 port:{c:5,w:'port_capitainerie',st:'Compte officiel · répond en semaine',q:[
  ['Bonjour, un capitaine doit-il payer une « taxe de débarquement » de 2 000 € par virement ?',['Bonjour. Non : aucune taxe de ce type n’existe, et le port ne fait jamais payer un particulier par virement.','C’est une arnaque très fréquente. Nous vous conseillons de signaler le compte et de porter plainte. Le site officiel cybermalveillance.gouv.fr peut aussi vous aider.']]]},

 clara:{c:6,w:'lea.ptt',o:'clara.ptt',sh:'Clara Petit',st:'Actif il y a 4 j',end:'Distribué',m:[
  ['d','Mer. 16 déc., 21:37'],['b','Je pars quelques jours, j’ai besoin de souffler 🌊'],['a','Tu vas où ?'],['b','Surprise 🙃 je t’envoie une carte postale, promis'],['b','Je vais être un peu injoignable, t’inquiète pas'],
  ['a','Tu prends le train ? Je t’emmène à la gare ?'],['b','[[Non c’est bon, départ super tôt, Montparnasse 6 h 😴|mtp]]'],['a','Ok… fais attention à toi ❤️',{r:'❤️'}],
  ['d','Ven. 18 déc., 20:02'],['a','Bien arrivée ?'],['a','Léa ?'],
  ['d','Sam. 19 déc., 23:48'],['a','Réponds stp, je m’inquiète vraiment']]},
 ecume:{c:6,w:'atelier_ecume',st:'Répond en général en 1 jour',q:[
  ['Bonjour, une illustratrice, Léa Petit, est-elle en résidence chez vous ?',['Bonjour. Nous ne donnons aucune information sur nos résidents, c’est une règle stricte de la résidence. Désolés.']],
  ['Je travaille pour sa sœur. Léa ne répond plus depuis 3 jours, sa famille est très inquiète.',['Je comprends.','Sans rien confirmer : nos résidents n’ont pas de réseau ici, c’est le principe. Ils peuvent appeler le soir depuis le téléphone fixe du phare.','Si sa sœur laisse un message à l’accueil, il sera transmis à la bonne personne 🙂']]]}
};
const dmOn=()=>Object.keys(DMS).filter(k=>DMS[k].c<=Math.max(S.arrived,0));
const dmUnread=()=>dmOn().filter(k=>DMS[k].m&&!S.dmSeen.includes(k)).length;
let dmA=null;
function dmMsgs(k){const d=DMS[k];if(d.m)return d.m;
  const out=[],asked=S.dm[k]||[];
  asked.forEach((qi,j)=>{const [q,rs]=d.q[qi];if(j===0)out.push(['d','Aujourd’hui']);out.push(['a',q]);
    const n=dmA&&dmA.k===k&&j===asked.length-1?dmA.n:rs.length;rs.slice(0,n).forEach(r=>out.push(['b',r]))});
  return out}
function rDM(k){
  const d=DMS[k],p=P[d.w],ms=dmMsgs(k),me=d.o||null;
  const nm2=w=>w==='a'?(me?P[me].n:nm()):p.n;
  let h=`<div class="fcard dmv"><div class="dmh"><button data-dml="1" aria-label="Retour aux messages">${SV.back}</button>${av(d.w)}<div class="dmn"><b>${esc(p.del?'Utilisateur Flux':p.n)}</b><small>${d.blk?(P[d.w].del?'Compte supprimé':'Compte indisponible'):esc(d.st)}</small></div><span class="dmi"><svg viewBox="0 0 24 24"><path d="M6.6 3.5l3 3-2 2.2a12 12 0 007.7 7.7l2.2-2 3 3-2.2 2.5C10.6 19.4 4.6 13.4 4.1 5.7z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 11v6M12 7.5v.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span></div>`;
  if(d.sh)h+=`<div class="dmsh">Conversation transférée par <b>${esc(d.sh)}</b>, depuis sa propre messagerie. Lecture seule.</div>`;
  h+=`<div class="dmpro">${av(d.w,1)}<b>${esc(p.del?'Utilisateur Flux':p.n)}</b><small>@${esc(d.w)} · Flux</small><button class="men" data-h="${d.w}">Voir le profil</button></div><div class="dmb">`;
  ms.forEach((x,i)=>{const [w,t,o]=x;
    if(w==='d'){h+=`<div class="dmd">${esc(t)}</div>`;return}
    if(w==='s'){h+=`<div class="dmsys">${esc(t)}</div>`;return}
    const nx=ms[i+1],last=!nx||nx[0]!==w,first=!ms[i-1]||ms[i-1][0]!==w;
    h+=`<div class="dmr ${w==='a'?'me':'th'}${first?' f':''}${last?' l':''}">${w==='b'?(last?av(d.w):'<span class="avs"></span>'):''}<div class="bbl${o?.ph?' pic':''}">${o?.ph?`<img src="photos/${o.ph}.jpg" alt="">`:rich(t)}${o?.r?`<span class="rx">${o.r}</span>`:''}</div></div>`});
  if(dmA&&dmA.k===k&&dmA.typing)h+=`<div class="dmr th f l">${av(d.w)}<div class="bbl typ"><i></i><i></i><i></i></div></div>`;
  const lastW=ms.filter(x=>x[0]==='a'||x[0]==='b').pop();
  if(!d.blk&&lastW&&lastW[0]==='a'&&!(dmA&&dmA.k===k))h+=`<div class="dmseen">${esc(d.end||'Vu')}</div>`;
  h+='</div>';
  if(d.sh||d.blk)h+=`<div class="dmf ro">${d.blk?(P[d.w].del?'Conversation transférée par '+esc(d.sh)+'. Lecture seule.':'Ce compte a bloqué '+esc(d.sh.split(' ')[0])+'.'):'Tu ne peux pas écrire dans une conversation transférée.'}</div>`;
  else{const asked=S.dm[k]||[],left=d.q.map((q,i)=>i).filter(i=>!asked.includes(i)),busy=dmA&&dmA.k===k;
    h+=`<div class="dmf">${left.length?`<div class="dmsug">${left.map(i=>`<button data-dmq="${k}|${i}" ${busy?'disabled':''}>${esc(plain(d.q[i][0]))}</button>`).join('')}</div>`:'<div class="dmdone">Tu as posé toutes tes questions.</div>'}<div class="dmin"><span>Votre message…</span><svg viewBox="0 0 24 24"><path d="M4 12l16-8-6 16-2-7z" fill="currentColor"/></svg></div></div>`}
  return h+'</div>';
}
function rDMList(){
  const ks=dmOn().reverse();
  return `<div class="fcard dml"><div class="dmlh"><h4>Messages</h4><span class="hint">${nm()}</span></div>${ks.length?ks.map(k=>{const d=DMS[k],ms=dmMsgs(k).filter(x=>x[0]==='a'||x[0]==='b'),l=ms[ms.length-1],u=!!d.m&&!S.dmSeen.includes(k);
    const pv=l?(l[0]==='a'?(d.o?'':'Vous : '):'')+(l[2]?.ph?'Photo':plain(l[1])):(d.q?'Écrire un message…':'');
    return `<button class="dmit${u?' u':''}" data-dmo="${k}">${av(d.w)}<span><b>${esc(P[d.w].del?'Utilisateur Flux':P[d.w].n)}</b>${d.sh?`<em>transférée par ${esc(d.sh.split(' (')[0])}</em>`:''}<small>${esc(pv)}</small></span>${u?'<i class="dot"></i>':''}</button>`}).join(''):'<p class="hint" style="padding:0 16px 14px">Aucun message.</p>'}</div>`;
}
function dmAsk(k,qi){
  if(dmA)return;const d=DMS[k];(S.dm[k]=S.dm[k]||[]).push(qi);save();
  const n=d.q[qi][1].length;dmA={k,n:0,typing:false};dmScroll=true;refresh('flux');
  const step=()=>{if(!dmA)return;
    if(dmA.n>=n){dmA=null;dmScroll=true;refresh('flux');return}
    dmA.typing=true;dmScroll=true;refresh('flux');
    setTimeout(()=>{if(!dmA)return;dmA.typing=false;dmA.n++;dmScroll=true;dmPing();refresh('flux');setTimeout(step,500)},700+Math.min(2200,d.q[qi][1][dmA.n].length*22))};
  setTimeout(step,900);
}
let dmScroll=false;
function dmPing(){const c=AU.ctx;if(!c||!AU.on||!AU.bus)return;const t=c.currentTime;[[988,0],[1319,.09]].forEach(([f,d])=>{const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime(.05,t+d+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d+.25);o.connect(g);g.connect(AU.bus);o.start(t+d);o.stop(t+d+.3)})}

/* ---- Tablette familiale (appareil confié par la cliente) ---- */
const TB={
 photos:[
  {img:'cook',t:'Jeudi 10 déc.',inf:'Jeudi 10 décembre · 20:14\n[[12 rue des Halles · Atelier Saveurs|meta1]]\nPrise avec : iPhone de Julien (photos partagées)'},
  {img:'risotto',t:'Jeudi 3 déc.',inf:'Jeudi 3 décembre · 21:40\n[[12 rue des Halles, Paris — un jeudi soir|meta2]]\nPrise avec : iPhone de Julien (photos partagées)'},
  {img:'toys',t:'28 nov.',inf:'Samedi 28 novembre · 10:02\nMarché de Noël, place de la Mairie\nPrise avec : iPhone de Sophie'},
  {img:'board',t:'24 nov.',inf:'Mardi 24 novembre · 16:31\nCollège Jean-Moulin\nPrise avec : iPhone de Sophie'},
  {img:'gym',t:'2 oct.',inf:'Vendredi 2 octobre · 18:55\nSalle Pulse\nPrise avec : iPhone de Julien'}],
 notes:[
  {t:'Idées 10 ans ❤️',d:'Modifiée jeudi 10 déc. par Julien',b:'[[Dîner fait maison !!! (risotto ? le fondant ?) — NE RIEN DIRE À SOPHIE|note10]]\n- Demander à maman de garder les enfants le 19\n- Bougies + nappe blanche\n- Mettre la playlist de notre mariage\n- Réserver les cours du jeudi jusqu’au 17 (le chef dit que je progresse 😅)'},
  {t:'Courses',d:'Modifiée lundi par Sophie',b:'- Lait, pain, œufs\n- Céréales des enfants (PAS celles au chocolat)\n- Lessive\n- Piles télécommande'},
  {t:'Codes Wi-Fi & école',d:'Modifiée le 2 sept. par Sophie',b:'Réunion parents : mercredi 16 déc. 18 h\nCantine : payer avant le 20'}],
 msgs:[
  {n:'Famille Roche 🏠',m:[['Mamie Jo','Julien mon chéri, c’est d’accord pour garder les petits le 19 au soir 😘','Mer. 9 déc.'],['Julien','[[Merci maman ! Chut 🤫|mamie]]'],['Sophie','Garder les petits le 19 ? Pourquoi ?'],['Julien','Pour rien 😇'],['Mamie Jo','😶']]},
  {n:'Julien ❤️',m:[['Sophie','Tu rentres à quelle heure ?','Jeu. 10 déc.'],['Julien','Après le sport, vers 22 h'],['Sophie','Ton sac de sport est dans le placard.'],['Julien','J’en ai un autre au boulot 😉'],['Sophie','Ok.']]},
  {n:'Léo (fils)',m:[['Léo','Maman tu peux m’acheter des cartes Pokémon','Ven. 11 déc.'],['Sophie','On verra 😊']]}],
 cal:[['Jeu. 3 déc.','19:30 – 21:30','[[A. S. (Julien)|agenda]]'],['Jeu. 10 déc.','19:30 – 21:30','A. S. (Julien)'],['Mer. 16 déc.','18:00','Réunion parents (Sophie)'],['Jeu. 17 déc.','19:30 – 21:30','A. S. (Julien)'],['Sam. 19 déc.','Toute la journée','❤️ 10 ans !'],['Jeu. 24 déc.','','Réveillon chez Mamie Jo']]
};
let tbA=null,tbI=null,tbInf=false;
function rTab(b){
  const IA={photos:['Photos','#fff','<circle cx="12" cy="7" r="3.2" fill="#ff9500"/><circle cx="17" cy="12" r="3.2" fill="#34c759" opacity=".9"/><circle cx="12" cy="17" r="3.2" fill="#007aff" opacity=".9"/><circle cx="7" cy="12" r="3.2" fill="#ff2d55" opacity=".9"/>'],notes:['Notes','#ffd60a','<rect x="5" y="4" width="14" height="16" rx="2" fill="#fff"/><path d="M8 9h8M8 12.5h8M8 16h5" stroke="#c9a200" stroke-width="1.6"/>'],msgs:['Messages','#34c759','<path d="M12 5c4.4 0 8 2.9 8 6.5S16.4 18 12 18c-.9 0-1.7-.1-2.5-.3L5.5 19l1.2-3C5 14.8 4 13.2 4 11.5 4 7.9 7.6 5 12 5z" fill="#fff"/>'],cal:['Calendrier','#fff','<text x="12" y="8.5" font-size="4.5" text-anchor="middle" fill="#ff3b30" font-family="system-ui" font-weight="700">JEU</text><text x="12" y="18.5" font-size="10" text-anchor="middle" fill="#111" font-family="system-ui">10</text>']};
  let h=`<div class="tbw"><div class="tbd"><div class="tbs"><span>21:15</span><span>Tablette des Roche</span><span>Wi-Fi 82 %</span></div><div class="tbc sc">`;
  if(!tbA){
    h+=`<div class="tbhome"><div class="tbwall"></div><div class="tbinfo">Accès à distance accordé par Sophie Roche, propriétaire de l’appareil. Cette tablette est partagée par toute la famille.</div><div class="tbgrid">${Object.entries(IA).map(([k,[n,c,ic]])=>`<button class="tbapp" data-tba="${k}"><span style="background:${c}"><svg viewBox="0 0 24 24">${ic}</svg></span><em>${n}</em></button>`).join('')}</div></div>`;
  }else{
    h+=`<div class="tbbar"><button data-tba="">‹ Accueil</button><b>${IA[tbA][0]}</b>${tbI!=null?`<button data-tbi="">Retour</button>`:'<span></span>'}</div>`;
    if(tbA==='photos'){
      if(tbI==null)h+=`<div class="tbsub">Récents · ${TB.photos.length} photos</div><div class="tbph">${TB.photos.map((p,i)=>`<button data-tbi="${i}"><img src="photos/${p.img}.jpg" alt="" loading="lazy"><small>${p.t}</small></button>`).join('')}</div>`;
      else{const p=TB.photos[tbI];h+=`<div class="tbview"><img src="photos/${p.img}.jpg" alt=""><button class="tbib" data-tbinf="1">ⓘ ${tbInf?'Masquer les infos':'Infos'}</button>${tbInf?`<div class="tbinfo2">${rich(p.inf).replace(/\n/g,'<br>')}</div>`:''}</div>`}
    }else if(tbA==='notes'){
      if(tbI==null)h+=`<div class="tblist">${TB.notes.map((n,i)=>`<button data-tbi="${i}"><b>${n.t}</b><small>${n.d}</small></button>`).join('')}</div>`;
      else{const n=TB.notes[tbI];h+=`<div class="tbnote"><h3>${n.t}</h3><small>${n.d}</small><div>${rich(n.b).replace(/\n/g,'<br>')}</div></div>`}
    }else if(tbA==='msgs'){
      if(tbI==null)h+=`<div class="tblist">${TB.msgs.map((c,i)=>`<button data-tbi="${i}"><b>${c.n}</b><small>${esc(plain(c.m[c.m.length-1][1]))}</small></button>`).join('')}<p class="tbnote2">Seules les conversations de Sophie (et le groupe familial dont elle fait partie) sont visibles ici.</p></div>`;
      else{const c=TB.msgs[tbI];h+=`<div class="tbchat">${c.m.map(([w,t,d])=>`${d?`<div class="tbday">${d}</div>`:''}<div class="bb${w==='Sophie'?' me':''}">${w==='Sophie'?'':`<small>${w}</small>`}${rich(t)}</div>`).join('')}</div>`}
    }else if(tbA==='cal'){
      h+=`<div class="tbsub">Décembre · agenda familial partagé</div><div class="tbcal">${TB.cal.map(([d,hr,t])=>`<div><b>${d}</b><span>${hr}</span><em>${rich(t)}</em></div>`).join('')}</div>`;
    }
  }
  b.innerHTML=h+'</div></div></div>';
}

/* ---- Carnet ---- */
let nbSel=null;
function rCarnet(b){
  const ks=CASES.map((c,k)=>k).filter(k=>k<=S.arrived).reverse();
  if(!ks.includes(nbSel))nbSel=ks.find(k=>S.case<=k)??ks[0]??null;
  const one=k=>{const c=CASES[k],solved=S.case>k,cl=S.clues.filter(x=>CL[x].c===k),hn=S.hints[k]||0;
    return `<h2>${esc(c.t)}<span class="tag${solved?' v':''}">${solved?'Classée':'En cours'}</span></h2><div class="meta">Client : ${esc(c.cl)} · ${esc(c.day)}</div>
    <p><b>Question :</b> ${inner(c.q)}${c.tool&&!S.tools.includes(c.tool)?`<br><span class="hint">Outil utile : ${TOOLS[c.tool].n} (sur ton téléphone)</span>`:''}</p>
    <b>Indices notés</b><div class="cl">${cl.map(x=>`<span>${esc(CL[x].t)}</span>`).join('')||'<span class="no">Aucun indice noté. Clique sur les passages surlignés dans les mails et les profils.</span>'}</div>
    ${solved?'':`<b>Coups de pouce</b><div class="hl">${c.hints.slice(0,hn).map(t=>`<p>${inner(t)}</p>`).join('')}${hn<3?`<button class="tbtn" data-hint="${k}">Indice ${hn+1}/3 (prime −10 %)</button>`:'<p class="hint">Plus d’indice disponible.</p>'}</div>`}`};
  b.innerHTML=`<div class="nb"><div class="nbl sc"><div class="hd">Carnet</div>${ks.map(k=>`<button data-nb="${k}" class="${k===nbSel?'on':''}"><b>${esc(CASES[k].t)}</b><small>${S.case>k?'Classée':'En cours'} · ${S.clues.filter(x=>CL[x].c===k).length} indice(s)</small></button>`).join('')}</div>
  <div class="nbp sc">${nbSel==null?'<p class="hint">Aucune affaire pour l’instant.</p>':ks.length>1&&small()?ks.map(one).join('<hr style="border:0;border-top:1px dashed #d8cfae;margin:22px 0">'):one(nbSel)}</div></div>`;
}

/* ---- Boutique ---- */
const TIC={meta:'<path d="M4 6h16v12H4z" fill="#fff"/><circle cx="12" cy="12" r="3.2" fill="none" stroke="#1f7a8c" stroke-width="2"/><path d="M7 4h4" stroke="#fff" stroke-width="2"/>',loupe:'<circle cx="10" cy="10" r="6" fill="#fff"/><circle cx="10" cy="10" r="3.6" fill="#e0a52a"/><path d="M14.5 14.5L20 20" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',arch:'<rect x="4" y="4" width="16" height="5" rx="1" fill="#fff"/><path d="M5 9h14v11H5z" fill="#fff" opacity=".85"/><path d="M10 13h4" stroke="#7a5ac9" stroke-width="2"/>'};
function rShop(b){
  const L=lvl(),pct=S.xp%100;
  b.innerHTML=`<div class="shop sc" style="height:100%"><h2>Boutique d’outils</h2><p class="hint" style="margin:0">Des outils légaux pour analyser ce qui est public. Solde : <b style="color:#1b1b1f">${euro(S.money)}</b></p><p class="hint" style="margin:4px 0 0">Trompé d’outil ? Tu peux revendre un outil installé, remboursé intégralement.</p>
  <div class="lv"><b>Niveau ${L}</b><i><b style="width:${pct}%"></b></i><span class="hint">${S.xp} XP · +100 par affaire</span></div>
  <div class="tools">${Object.entries(TOOLS).map(([k,t])=>{const own=S.tools.includes(k),lock=L<t.lvl,poor=S.money<t.price;
    return `<div class="tool"><div class="tt"><span class="g" style="--c:${t.col}"><svg viewBox="0 0 24 24">${TIC[k]}</svg></span><h3>${t.n}<small>Pistes Labs · niveau ${t.lvl}</small></h3></div><p>${esc(t.d)}</p><div class="pr"><b>${euro(t.price)}</b>${own?`<span class="tag v" style="margin:0">Installé</span><button class="sbtn" data-sell="${k}">Revendre</button>`:`<button class="pbtn" data-buy="${k}" ${lock||poor?'disabled':''}>${lock?'Niveau '+t.lvl+' requis':poor?'Solde insuffisant':'Acheter'}</button>`}</div></div>`}).join('')}
  <div class="tool"><div class="tt"><span class="g" style="--c:#5d6a70"><svg viewBox="0 0 24 24"><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" fill="#fff"/></svg></span><h3>Accès plus poussés<small>Bientôt</small></h3></div><p>D’autres outils arrivent avec la réputation. Mais jamais de logiciel espion : ce n’est pas notre métier.</p></div></div></div>`;
}

/* ================= TROUVO (recherche web, onglet du Navigateur) =================
   Pages publiques fictives. b : texte (paragraphes séparés par une ligne vide) ou fil [[auteur, info, texte]]. */
const WEB={
 broc:{c:7,site:'Brocantik',dom:'brocantik.fr',u:'/montres/lip-himalaya-1964-48217',t:'Lip Himalaya 1964, or, gravée — 3 900 €',d:'Annonce publiée le 18 déc. 2026',ty:'site',kw:'lip himalaya montre or 1964 gravee collection ancienne vintage brocantik annonce',
  s:'Montre homme Lip Himalaya, années 60, boîtier or, gravure au dos. Vendeur professionnel.',
  b:`Superbe Lip Himalaya de 1964, boîtier or, mouvement d’origine révisé. [[Gravure au dos « R ♥ P 1964 », numéro de série 48217|serie]]. Pièce rare, idéale pour collectionneur.

Prix : 3 900 €. Remise en main propre à Pessac, ou envoi assuré.

Vendeur : fd_collection · Professionnel · Pessac (33) · membre depuis 2025.`},
 echo:{c:7,site:'L’Écho du Limousin',dom:'echo-limousin.fr',u:'/faits-divers/faux-expert-condamne',t:'Le faux expert qui visait les personnes âgées condamné',d:'14 mars 2024',ty:'news',kw:'delmas antiquites faux expert condamne limoges demarchage personnes agees bijoux frederic',
  s:'Sous le nom « Delmas Antiquités », il rachetait bijoux et montres pour quelques euros.',
  b:`Il se présentait comme « expert agréé » et sonnait chez des personnes âgées de Limoges et de la Haute-Vienne. Sous l’enseigne « Delmas Antiquités », il rachetait colliers, alliances et montres pour quelques dizaines d’euros.

[[Frédéric Delmas, 47 ans, a été condamné pour démarchage abusif de personnes vulnérables|juge7]]. L’avocate des familles rappelle qu’aucun « agrément d’expert » n’existe pour ce type de démarchage, et qu’un délai de rétractation de 14 jours s’applique aux achats faits à domicile.`},
 dgccrf:{c:7,site:'Conso Vigilance',dom:'conso-vigilance.fr',u:'/fiches/achat-or-domicile',t:'Achat d’or ou de bijoux à domicile : vos droits',d:'Mis à jour en 2026',ty:'site',kw:'achat or domicile bijoux montre demarchage expert droits retractation plainte personnes agees',
  s:'Le vendeur dispose d’un délai pour changer d’avis, et l’acheteur doit remettre un bon d’achat complet.',
  b:`Un professionnel qui achète de l’or ou des bijoux à domicile doit remettre un bon d’achat détaillé : son identité, son numéro d’entreprise, le poids, le prix, la date.

Un « reçu » sans nom ni numéro d’entreprise est un signal d’alerte. Les victimes peuvent porter plainte, et la police pourra remonter la piste si l’objet est retrouvé.`},
 vigiew:{c:8,site:'Phare du Cap Ferret',dom:'phare-capferret.fr',u:'/visiter',t:'Visiter le phare du Cap Ferret',d:'',ty:'site',kw:'phare cap ferret visite marches 258 lege arcachon bassin',
  s:'258 marches pour une vue sur tout le Bassin d’Arcachon.',
  b:`Le phare du Cap Ferret se visite toute l’année. 258 marches mènent à la lanterne, à 53 mètres au-dessus du sol : la vue embrasse le Bassin, la dune du Pilat et l’océan.

Juste au pied du phare, le Café de la Vigie accueille les visiteurs depuis plus de trente ans.`},
 notaires:{c:8,site:'Annuaire des notaires',dom:'annuaire-notaires.fr',u:'/gironde/gujan-mestras',t:'Notaires à Gujan-Mestras (33)',d:'',ty:'site',kw:'notaire notaires gujan mestras gironde etude lacaze testament succession',
  s:'1 étude notariale à Gujan-Mestras.',
  b:`[[Étude de Maître Hélène Lacaze, notaire. 4 allée des Pins, Gujan-Mestras|lacaze]]. Successions, testaments, immobilier. Sur rendez-vous.`},
 fcddvw:{c:8,site:'Service Public Facile',dom:'service-public-facile.fr',u:'/famille/succession/testament-introuvable',t:'Comment savoir si un défunt a laissé un testament ?',d:'Mis à jour le 2 nov. 2026',ty:'site',kw:'testament introuvable defunt savoir succession notaire fichier fcddv dernieres volontes heritier',
  s:'Le notaire chargé de la succession peut interroger un fichier national.',
  b:`Un testament déposé chez un notaire est inscrit au [[fichier central des dispositions de dernières volontés (FCDDV)|fcddv]].

Après le décès, le notaire chargé de la succession, ou un héritier muni de l’acte de décès, peut demander si un testament y est enregistré, et chez quel notaire. Inutile de fouiller la maison : c’est la démarche officielle.`},

 guide:{c:0,site:'Pistes · le blog',dom:'pistes.fr',u:'/blog/methode-sources-ouvertes',t:'Enquêter avec des sources ouvertes : la méthode Pistes',d:'2 sept. 2026',ty:'blog',kw:'methode enquete sources ouvertes osint conseils recherche internet plans carte avis pistes nadia',
  s:'Un nom, une ville, un détail : croiser les sources publiques, sans jamais forcer une porte.',
  b:`Nos enquêtes partent toujours de ce qui est public : réseaux sociaux, sites d’entreprises, journaux locaux, annuaires, avis laissés sur des cartes.

1. Cherche un nom avec une ville (« Prénom Nom Ville »). Un pseudo est souvent réutilisé ailleurs.

2. Ouvre Plans : les lieux ont des horaires, des photos, une vue de la rue, et des avis signés. Les gens y écrivent des choses très personnelles.

3. Une preuve solide vient de deux sources différentes. Si Flux dit une chose, cherche-la aussi ailleurs.

4. Jamais d’accès à un compte, à un téléphone, à une banque, même « juste pour voir ». Ce n’est pas de l’enquête, c’est un délit.

— Nadia`},
 meteo:{c:0,site:'Météo Ciel',dom:'meteo-ciel.fr',u:'/previsions',t:'Prévisions météo de la semaine',d:'aujourd’hui',ty:'site',kw:'meteo temps pluie previsions paris rennes nantes lyon nice belle ile quiberon tempete',
  s:'Pluie sur la moitié nord, grand soleil sur la Côte d’Azur, tempête au large de la Bretagne.',
  b:`Paris : pluie continue, 9 °C.

Nantes et Rennes : averses, 10 °C.

Nice : grand soleil toute la semaine, 17 °C.

Belle-Île-en-Mer : avis de tempête du 19 au 22 décembre, rafales à 110 km/h. Liaisons maritimes perturbées.`},

 forum0:{c:0,site:'Forum Objectif',dom:'forum-objectif.fr',u:'/materiel/teleobjectifs/t-48211',t:'Premier test de mon 300 mm (depuis ma fenêtre)',d:'29 nov. 2026',ty:'forum',kw:'theo_l theo lambert 300 mm teleobjectif fenetre voisin rue des tanneurs pistache chat objectif photo test immeuble en face',
  s:'Je viens de recevoir mon 300 mm d’occasion. Premier test depuis mon salon, au 3e étage, rue des Tanneurs…',
  b:[['Théo_L','membre depuis 2021 · 212 messages','Salut à tous ! Je viens de recevoir mon 300 mm d’occasion (merci Pistache de ne pas l’avoir fait tomber 🐈). [[Premier test depuis mon salon, au 3e étage, rue des Tanneurs : je vise l’immeuble d’en face et j’arrive à lire les titres des livres sur une étagère|forum]]. Ça pique !'],
   ['Mod_Claire','modératrice','Belle optique, Théo. Mais attention : photographier des gens chez eux sans leur accord, c’est une atteinte à la vie privée, et c’est puni par la loi. Fais tes tests sur des oiseaux 🙂'],
   ['Théo_L','membre depuis 2021','T’inquiète, c’est juste pour tester. Et personne ne sait que c’est moi de toute façon 😉'],
   ['Mod_Claire','modératrice','Sujet verrouillé.']]},
 pro0:{c:0,site:'ProLien',dom:'prolien.com',u:'/in/hugo-delattre',t:'Hugo Delattre — Développeur back-end · Kodalyon · Lyon',d:'mis à jour le 2 déc.',ty:'pro',kw:'hugo delattre developpeur lyon kodalyon ex',
  s:'Développeur back-end chez Kodalyon. Lyon, Auvergne-Rhône-Alpes.',
  b:`Localisation : [[Lyon, depuis le 1er décembre 2026|lyon]]

Expérience : développeur back-end chez Kodalyon (Lyon), depuis déc. 2026. Avant : agence web à Paris, 2021 – 2026.

Activité : « Nouveau poste, nouvelle ville. Contre toute attente, Lyon me plaît beaucoup. »`},
 lapage:{c:0,site:'Librairie La Page',dom:'librairie-lapage.fr',u:'/equipe',t:'Librairie La Page — L’équipe',d:'',ty:'site',kw:'librairie la page ines moreau margaux bensaid libraire equipe rue des tanneurs jeux de societe',
  s:'Inès (romans, jeux de société) et Margaux (le samedi) vous accueillent à deux pas de la rue des Tanneurs.',
  b:`Inès Moreau : romans, polars, jeux de société. Elle habite le quartier depuis toujours.

Margaux Bensaïd : le samedi, entre deux stages. Actuellement à Montréal jusqu’en mars, elle nous manque.

Ouvert du mardi au samedi, 10 h – 19 h.`},

 saveurs:{c:1,site:'Atelier Saveurs',dom:'atelier-saveurs.fr',u:'/cours-du-soir',t:'Cours du soir — Atelier Saveurs, 12 rue des Halles',d:'',ty:'site',kw:'atelier saveurs cours cuisine soir jeudi rue des halles diner anniversaire cycle risotto inscription',
  s:'Cycle « Dîner d’anniversaire » : six jeudis pour apprendre à cuisiner un menu complet pour quelqu’un qu’on aime.',
  b:`Lundi : pâtisserie (complet).

Mardi : cuisines du monde.

[[Jeudi : cycle « Dîner d’anniversaire », six séances de 19 h 30 à 21 h 30, du 12 novembre au 17 décembre. Le but : cuisiner seul un menu complet (entrée, risotto, dessert) pour une personne qu’on aime|cycle]].

Tarif : 240 € le cycle. Nos élèves restent anonymes sur nos photos, promis.`},
 pulse:{c:1,site:'Salle Pulse',dom:'salle-pulse.fr',u:'/horaires',t:'Horaires de la salle Pulse — décembre',d:'1er déc. 2026',ty:'site',kw:'salle pulse sport horaires decembre travaux fermee jeudi musculation',
  s:'Travaux en décembre : la salle est fermée le jeudi soir.',
  b:`Lundi au mercredi : 7 h – 22 h.

[[Jeudi : fermé à partir de 18 h pendant tout le mois de décembre (travaux des vestiaires)|gym]].

Vendredi : 7 h – 21 h. Week-end : 9 h – 18 h.`},

 pro2:{c:2,site:'ProLien',dom:'prolien.com',u:'/in/yanis-marchand-44',t:'Yanis Marchand — Technicien réseaux · Ouest Fibre',d:'mis à jour en 2025',ty:'pro',kw:'yanis marchand technicien reseaux ouest fibre nantes rennes mission chantier',
  s:'Basé à Nantes. En mission sur le chantier fibre de Rennes depuis 2023.',
  b:`Localisation : [[Nantes (Loire-Atlantique) · en mission à Rennes depuis janvier 2023|prolien]]

Expérience : technicien réseaux chez Ouest Fibre depuis 2017. Mission longue durée sur le chantier fibre de Rennes Métropole, de 2023 à décembre 2026.

À propos : « Fier papa. Nantais pour toujours. »`},
 gazette:{c:2,site:'La Gazette des Hauts-Pavés',dom:'ecole-hautspaves.fr',u:'/gazette/juin-2026',t:'Retour sur la kermesse de juin — École maternelle des Hauts-Pavés, Nantes',d:'juin 2026',ty:'news',kw:'gazette ecole maternelle hauts paves nantes kermesse garnier noe marchand crepes parents association moyenne section',
  s:'Merci aux parents bénévoles ! Le stand crêpes a battu tous les records…',
  b:`Quelle journée ! Plus de 300 visiteurs, un soleil inespéré et des enfants ravis.

[[Le stand crêpes, tenu par Sarah G. et Yanis M., les parents de Noé (moyenne section), a battu tous les records : 212 crêpes|ecole]] !

L’association des parents remercie aussi la Boulangerie du Château pour les chouquettes offertes.

Contact de l’association : chez Sarah Garnier, trésorière, 14 rue des Hauts-Pavés, Nantes.`},

 loi:{c:3,site:'Le Fil Info',dom:'lefilinfo.fr',u:'/societe/logiciels-espions-couple',t:'Logiciels espions dans le couple : ce que dit la loi',d:'3 nov. 2026',ty:'news',kw:'appli application logiciel espion telephone couple surveiller surveillance loi prison amende mot de passe conjoint jalousie localisation',
  s:'Installer une appli espion sur le téléphone de son ou sa partenaire, c’est un délit. Explications.',
  b:`Lire les messages de son ou sa partenaire, suivre sa position ou écouter ses appels sans son accord : [[c’est un délit, puni de 2 ans de prison et 60 000 € d’amende quand il est commis dans le couple|loi]].

Deviner un mot de passe pour entrer dans un compte qui n’est pas le sien est aussi puni par la loi.

Les associations le rappellent : la surveillance est souvent un signe de contrôle. Si vous êtes inquiet, parlez-en. Si vous êtes surveillé, des associations peuvent vous aider.`},
 ensa:{c:3,site:'École d’architecture',dom:'ecole-archi.fr',u:'/actualites/rendus-decembre',t:'Rendus de décembre : l’atelier maquettes ouvert jour et nuit',d:'10 déc. 2026',ty:'site',kw:'ecole architecture archi rendu projet 22 decembre atelier maquettes ouvert nuit etudiants emma',
  s:'Jusqu’au rendu du 22 décembre, l’atelier maquettes reste ouvert 24 h/24.',
  b:`Jusqu’au rendu du 22 décembre, l’atelier maquettes reste ouvert 24 h/24. Café offert par le BDE à partir de minuit.

Les étudiants de 4e année présentent leur projet devant un jury extérieur. Courage à tous !`},

 novalis:{c:4,site:'Novalis Conseil',dom:'novalis-conseil.fr',u:'/actualites/seminaire-2026',t:'Actualités — Séminaire annuel 2026',d:'4 déc. 2026',ty:'site',kw:'novalis conseil seminaire annuel lyon annule visio chloe vernet lucie marchal paul henry equipe cheffe de projet',
  s:'Le séminaire annuel de Lyon n’aura pas lieu cette année. Il est remplacé par une visio.',
  b:`Chers collaborateurs,

[[Le séminaire annuel prévu à Lyon les 12 et 13 décembre est annulé. Il est remplacé par une visio le vendredi 11 décembre, de 9 h à 12 h|novalis]].

Merci de votre compréhension.

Notre équipe : Paul Henry (RH), Lucie Marchal (contrôle de gestion), Chloé Vernet (cheffe de projet), et 14 autres collègues.`},
 voileweb:{c:4,site:'La Voile Bleue',dom:'lavoilebleue-nice.fr',u:'/',t:'La Voile Bleue — Restaurant, Promenade des Anglais, Nice',d:'',ty:'site',kw:'la voile bleue restaurant nice promenade des anglais terrasse coucher de soleil reservation',
  s:'Cuisine de la mer, terrasse face à la baie. Ouvert tous les soirs.',
  b:`Cuisine de la mer, terrasse face à la baie des Anges. Ouvert tous les soirs de 19 h à 23 h.

Le samedi, réservez votre table « coucher de soleil » (vers 17 h en décembre).

Vos avis sont sur Plans : merci à tous !`},

 vigil:{c:5,site:'Vigilance Arnaques',dom:'vigilance-arnaques.org',u:'/alertes/faux-capitaine',t:'Arnaques aux sentiments : le faux « capitaine au long cours »',d:'28 nov. 2026',ty:'news',kw:'capitaine au long cours richard arnaque arnaques sentiments faux profil marin taxe port virement coeur veuf escroquerie',
  s:'Toujours en mer, veuf, jamais d’appel vidéo… puis une « taxe du port » à payer par virement.',
  b:`Depuis un an, nous recevons des dizaines de signalements. Le scénario ne change jamais : un « capitaine » veuf, toujours en mer, qui refuse les appels vidéo, puis demande une « taxe du port » par virement.

[[Les messages sont copiés mot pour mot d’une victime à l’autre : « Encore en mer, loin de tout, mais mon cœur est à… ». Seule la ville change|copie]].

La photo de profil la plus utilisée : une barre à roue de paquebot, volée sur le site d’un musée.

Que faire ? Ne rien envoyer. Garder les messages. Signaler le profil. Porter plainte. Et rappelez-vous : ce n’est jamais la faute des victimes.`},
 musee:{c:5,site:'Musée des Paquebots',dom:'musee-paquebots.fr',u:'/collection/barre-a-roue',t:'Collection : la barre à roue du paquebot « Belle-Aurore »',d:'publié en 2016',ty:'site',ph:'wheel',kw:'musee paquebots barre a roue belle aurore collection havre photo bateau capitaine',
  s:'Barre à roue en teck et laiton du paquebot « Belle-Aurore » (1952).',
  b:`[[Barre à roue en teck et laiton du paquebot « Belle-Aurore » (1952). Photo : © Musée des Paquebots, 2016|musee]].

Attention : cette photo est régulièrement volée par des escrocs sur les réseaux sociaux. Aucun « capitaine » n’est lié à notre musée.`},

 ecume:{c:6,site:'Résidence L’Écume',dom:'residence-ecume.fr',u:'/residents/hiver-2026',t:'Résidents de l’hiver 2026 — L’Écume, Belle-Île-en-Mer',d:'1er déc. 2026',ty:'site',kw:'residence ecume artistes belle ile en mer residents hiver lea petit illustration kerdonis locmaria',
  s:'Quatre artistes, dix jours, pas de réseau : nos résidents de l’hiver.',
  b:`Cet hiver, L’Écume accueille quatre artistes pendant dix jours, [[du 18 au 28 décembre : Léa Petit (illustration, Paris), Tom Agbo (écriture), Mona Rouxel (céramique) et Paul Le Goff (photo)|resid]].

Pas de réseau mobile à la résidence, c’est le principe. Les proches peuvent joindre l’accueil au téléphone fixe : le numéro est sur notre fiche Plans.`},
 bateaux:{c:6,site:'Bateaux des Îles',dom:'bateaux-des-iles.fr',u:'/horaires/quiberon-le-palais',t:'Horaires Quiberon ↔ Le Palais (Belle-Île)',d:'hiver 2026',ty:'site',kw:'bateau ferry quiberon le palais belle ile horaires traversee',
  s:'Départs de Quiberon à 8 h 30, 11 h et 16 h 30. Traversée : 45 minutes.',
  b:`Départs de Quiberon : 8 h 30, 11 h et 16 h 30. Traversée : 45 minutes.

En cas de tempête, les traversées peuvent être annulées. Renseignez-vous la veille.`}
};
const STOP=new Set('le la les de des du un une et a au aux en sur pour par avec l d qui que est son sa ses mon ma mes ce cette dans'.split(' '));
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’'«»"@#.,;:!?()\-_/]/g,' ').replace(/\s+/g,' ').trim();
let bt='flux',wq='',wp=null,wB=[],wF=[];
function wSearch(q){
  const tk=norm(q).split(' ').filter(w=>w.length>1&&!STOP.has(w));if(!tk.length)return [];
  const out=[];
  for(const [k,p] of Object.entries(WEB)){if(p.c>Math.max(S.arrived,0))continue;
    const hay=' '+norm(p.t+' '+p.s+' '+p.kw+' '+p.site)+' ',tt=norm(p.t);
    const hit=tk.filter(w=>hay.includes(w)).length;if(hit<Math.max(1,Math.ceil(tk.length*.6)))continue;
    out.push([k,hit*10+tk.filter(w=>tt.includes(w)).length*3-(k==='meteo'?5:0)])}
  return out.sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
}
function btabs(){
  const ft=fp?.startsWith('__dm')?'Messages · Flux':fp&&P[fp]?`${P[fp].n} · Flux`:'Flux';
  const wt=wp?WEB[wp].site:wq?wq+' — Trouvo':'Trouvo';
  return `<div class="btabs"><button class="btab${bt==='flux'?'':' off'}" data-bt="flux"><span class="fav">f</span><span>${esc(ft)}</span></button><button class="btab${bt==='web'?'':' off'}" data-bt="web"><span class="fav tv">t</span><span>${esc(wt)}</span></button><div class="btab ghost">+</div></div>`;
}
function wBody(p){
  if(Array.isArray(p.b))return `<div class="wthr">${p.b.map(([a,i,t])=>`<div class="wpo"><div class="wpa"><span class="av" style="background:${hcol(a)}">${esc(a.slice(0,1))}</span><b>${esc(a)}</b><small>${esc(i)}</small></div><div>${rich(t)}</div></div>`).join('')}</div>`;
  return p.b.split('\n\n').map(x=>`<p>${rich(x)}</p>`).join('');
}
function rWeb(b){
  const url=wp?`<span>${esc(WEB[wp].dom)}<em>${esc(WEB[wp].u)}</em></span>`:wq?`<span>trouvo.fr<em>/recherche?q=${esc(encodeURIComponent(wq))}</em></span>`:'<span>trouvo.fr</span>';
  let h=`<div class="brw">${btabs()}<div class="bnav"><button data-wnav="back" aria-label="Précédent" ${wB.length?'':'disabled'}>${SV.back}</button><button data-wnav="fwd" aria-label="Suivant" ${wF.length?'':'disabled'}>${SV.fwd}</button><button data-wnav="rel" aria-label="Actualiser">${SV.rel}</button><div class="url">${SV.lockI}${url}</div></div><div class="bp sc wbp${fLoad?' ld':''}">`;
  fLoad=false;
  const form=big=>`<form class="wsf${big?' big':''}" id="wsF"><input id="wq" type="search" placeholder="Rechercher sur le web" value="${esc(wq)}" aria-label="Rechercher sur le web" autocomplete="off"><button aria-label="Rechercher">${SV.search}</button></form>`;
  if(wp){const p=WEB[wp];
    h+=`<div class="wtop"><button class="wlogo sm" data-whome="1">trouvo</button>${form()}</div><article class="wpage ty-${p.ty}"><div class="wsite"><span class="wfav">${esc(p.site.slice(0,1))}</span><div><b>${esc(p.site)}</b><small>${esc(p.dom)}</small></div></div><h1>${esc(p.t)}</h1>${p.d?`<div class="wd">${esc(p.d)}</div>`:''}${p.ph?`<div class="wimg"><img src="photos/${PH[p.ph]?.img||p.ph}.jpg" alt=""></div>`:''}<div class="wtx">${wBody(p)}</div></article>`;
  }else if(wq.trim()){const r=wSearch(wq);
    h+=`<div class="wtop"><button class="wlogo sm" data-whome="1">trouvo</button>${form()}</div><div class="wres"><div class="hint">${r.length?`Environ ${r.length} résultat${r.length>1?'s':''}`:''}</div>${r.map(k=>{const p=WEB[k];return `<div class="wr"><div class="wrs"><span class="wfav">${esc(p.site.slice(0,1))}</span><span><b>${esc(p.site)}</b><small>${esc(p.dom+p.u)}</small></span></div><button class="wrt" data-wp="${k}">${esc(p.t)}</button><p>${p.d?`<span class="hint">${esc(p.d)} — </span>`:''}${esc(p.s)}</p></div>`}).join('')}
    ${r.length?'':`<div class="wnone"><b>Aucun résultat pour « ${esc(wq.trim())} »</b><p class="hint">Essaie un nom avec une ville, un pseudo, le nom d’un lieu ou d’une entreprise. Moins de mots, c’est souvent mieux.</p></div>`}</div>`;
  }else{
    h+=`<div class="whome"><div class="wlogo">trouvo</div>${form(1)}<p class="hint">Le web public, sans pister personne.</p><div class="wsug">${['méthode sources ouvertes','météo'].map(s=>`<button data-wsug="${esc(s)}">${esc(s)}</button>`).join('')}</div></div>`;
  }
  b.innerHTML=h+'<div class="ffoot">Trouvo · résultats fictifs pour le jeu Pistes</div></div></div>';
  const f=b.querySelector('#wsF');f.onsubmit=e=>{e.preventDefault();const v=b.querySelector('#wq').value.trim();if(!v)return;wB.push([wq,wp]);wF=[];wq=v;wp=null;fLoad=true;track('recherche-web');refresh('flux')};
}

/* ================= PLANS (cartes) ================= */
const CITY={
 paris:{n:'Paris',lat:48.857,lon:2.352,w:'river'},nantes:{n:'Nantes',lat:47.218,lon:-1.554,w:'river'},rennes:{n:'Rennes',lat:48.117,lon:-1.678,w:'river'},
 lyon:{n:'Lyon',lat:45.764,lon:4.836,w:'river'},nice:{n:'Nice',lat:43.71,lon:7.262,w:'sea'},dijon:{n:'Dijon',lat:47.322,lon:5.041},
 havre:{n:'Le Havre',lat:49.494,lon:0.107,w:'sea'},quiberon:{n:'Quiberon',lat:47.484,lon:-3.12,w:'sea'},belle:{n:'Belle-Île-en-Mer',lat:47.335,lon:-3.08,w:'isle'},
 bordeaux:{n:'Bordeaux',lat:44.837,lon:-0.579,w:'river'},pessac:{n:'Pessac',lat:44.806,lon:-0.631},ferret:{n:'Cap Ferret',lat:44.646,lon:-1.248,w:'sea'},gujan:{n:'Gujan-Mestras',lat:44.636,lon:-1.067,w:'sea'}
};
// x,y : position sur le plan (0-100 × 0-64). sv : vue de la rue (photo, ou façade dessinée {fl,col,num,box}).
const PL={
 argonne:{c:7,n:'Domicil’Express',cat:'Domiciliation d’entreprises',city:'bordeaux',ad:'12 cours de l’Argonne, Bordeaux',x:44,y:30,st:'Cours de l’Argonne',r:2.1,nr:17,kw:'12 cours argonne armand expertise domiciliation boite lettres',
  info:'Adresse administrative pour entreprises : courrier reçu et réexpédié. Aucun bureau ouvert au public.',
  rv:[['Thierry M.',1,'il y a 2 mois','[[Je cherchais « Armand Expertise » à cette adresse : ce n’est qu’une boîte aux lettres parmi des dizaines|boite7]]. Personne sur place.'],['Sandra',3,'il y a 5 mois','Pratique pour une micro-entreprise.']]},
 fdpl:{c:7,n:'FD Collection',cat:'Montres et bijoux anciens',city:'pessac',ad:'8 rue des Chênes, Pessac',x:58,y:36,st:'Rue des Chênes',r:3.2,nr:9,h:'Sur rendez-vous uniquement',kw:'fd collection montres bijoux anciens collection pessac brocantik',
  info:'Showroom privé, sur rendez-vous. Vente en ligne sur Brocantik.',
  rv:[['Paul C.',2,'il y a 3 semaines','Belles pièces, mais impossible de savoir d’où elles viennent.'],['Réponse du propriétaire',0,'il y a 3 semaines','[[Toutes nos pièces sont achetées en toute légalité. — Frédéric Delmas, gérant|fdcol]]']]},
 pharepl:{c:8,n:'Phare du Cap Ferret',cat:'Monument',city:'ferret',ad:'Avenue du Phare, Lège-Cap-Ferret',x:50,y:28,st:'Avenue du Phare',r:4.7,nr:2312,kw:'phare cap ferret 258 marches monument',
  info:'258 marches, 53 m. Ouvert toute l’année.',rv:[['Camille',5,'il y a 1 mois','Les 258 marches valent le coup !']]},
 vigiepl:{c:8,n:'Café de la Vigie',cat:'Café',city:'ferret',ad:'Au pied du phare, Lège-Cap-Ferret',x:56,y:34,st:'Avenue du Phare',r:4.8,nr:154,h:'8 h – 19 h',kw:'cafe vigie lucette phare cap ferret',
  info:'Café et crêpes au pied du phare. Lucette, la patronne, répond aux mails : cafe.vigie@pigeonmail.fr',
  rv:[['Josiane',5,'il y a 3 semaines','[[Lucette garde encore précieusement « la dernière grille de Marcel », notre auteur de mots fléchés. Elle dit qu’elle attend quelqu’un|vigie]].'],['Hugo B.',4,'il y a 2 mois','Le meilleur café après les 258 marches.']]},
 lacazepl:{c:8,n:'Étude de Maître Lacaze',cat:'Notaire',city:'gujan',ad:'4 allée des Pins, Gujan-Mestras',x:46,y:30,st:'Allée des Pins',r:4.5,nr:21,h:'Sur rendez-vous',kw:'notaire etude lacaze gujan mestras testament succession',
  info:'Successions, testaments, immobilier.',rv:[['Régis R.',5,'il y a 3 mois','Matinée efficace pour les papiers de mon oncle. Merci Maître.']]},

 tan7:{c:0,n:'7 rue des Tanneurs',cat:'Immeuble d’habitation',city:'paris',ad:'7 rue des Tanneurs, Paris',x:46,y:30,st:'Rue des Tanneurs',kw:'ines moreau domicile',
  sv:{img:'fac7',d:'oct. 2026',t:'Immeuble en briques de quatre étages. Au 2e, côté rue, une fenêtre avec une étagère pleine de livres.'},info:'Bâtiment d’habitation de 1902. Façade sur rue.'},
 tan8:{c:0,n:'8 rue des Tanneurs',cat:'Immeuble d’habitation',city:'paris',ad:'8 rue des Tanneurs, Paris',x:46,y:22,st:'Rue des Tanneurs',kw:'theo lambert en face',
  sv:{img:'fac8',d:'oct. 2026',t:'[[Le 8 fait face au 7, de l’autre côté d’une rue étroite (14 m) : les fenêtres du 3e donnent droit sur le 2e étage d’en face|vis]]'},info:'Immeuble de six étages, face au n° 7. Rue à sens unique, 14 m de façade à façade.'},
 lapage:{c:0,n:'Librairie La Page',cat:'Librairie',city:'paris',ad:'22 rue des Tanneurs, Paris',x:62,y:30,st:'Rue des Tanneurs',img:'books',r:4.7,nr:212,h:'Mardi – samedi : 10 h – 19 h',kw:'librairie ines',
  rv:[['Juliette B.',5,'il y a 2 semaines','Inès est une libraire formidable, toujours le bon conseil.'],['Théo L.',1,'en octobre','[[Service glacial. On propose un café à la libraire et on se fait recaler devant tout le monde|avis0]].'],['Karim D.',5,'il y a 1 mois','Le rayon jeux de société est une pépite.']]},

 saveurs:{c:1,n:'Atelier Saveurs',cat:'Cours de cuisine',city:'paris',ad:'12 rue des Halles, Paris',x:30,y:40,st:'Rue des Halles',img:'risotto',r:4.9,nr:86,h:'Lundi, mardi, jeudi : 19 h 30 – 21 h 30',kw:'cours cuisine atelier',
  rv:[['Julien R.',5,'il y a 3 semaines','[[Super ambiance, chef patient. Je prépare une surprise pour ma femme, chut ! Si elle lit ça : tu n’as rien vu 😄|avisj]]'],['Camille P.',5,'il y a 1 mois','Mon binôme du jeudi est le plus motivé de la classe 😂'],['Hélène V.',4,'il y a 2 mois','Cours top, un peu cher.']]},
 pulse:{c:1,n:'Salle Pulse',cat:'Salle de sport',city:'paris',ad:'40 boulevard Voltaire, Paris',x:72,y:46,st:'Boulevard Voltaire',img:'gym',r:3.8,nr:301,h:'[[Jeudi : fermé à partir de 18 h (travaux, tout décembre)|gym]]',kw:'sport salle musculation',
  rv:[['Bastien G.',2,'il y a 1 semaine','Fermé le jeudi soir pour travaux, c’est pénible.'],['Nora S.',4,'il y a 1 mois','Bons coachs.']]},

 boul:{c:2,n:'Boulangerie du Château',cat:'Boulangerie',city:'nantes',ad:'3 rue des Hauts-Pavés, Nantes',x:40,y:26,st:'Rue des Hauts-Pavés',img:'cake',r:4.8,nr:540,h:'Tous les jours sauf lundi : 7 h – 19 h 30',kw:'boulangerie chateau chouquettes',
  rv:[['Yanis M.',5,'il y a 2 ans','[[Les meilleures chouquettes de Nantes. Mon fils les adore, on vient tous les samedis matin|chouq]].'],['Sarah G.',5,'il y a 1 an','Notre boulangerie depuis cinq ans 🥐'],['Pierre L.',4,'il y a 3 mois','Bon pain, file d’attente le dimanche.']]},
 hp14:{c:2,n:'14 rue des Hauts-Pavés',cat:'Maison',city:'nantes',ad:'14 rue des Hauts-Pavés, Nantes',x:52,y:26,st:'Rue des Hauts-Pavés',kw:'garnier maison',
  sv:{img:'bal',tag:'S. GARNIER – Y. MARCHAND',d:'août 2026',t:'[[Vue de la rue (août 2026), zoom sur la porte : plaque « S. Garnier – Y. Marchand » au-dessus de la fente à lettres|boite]]'},info:'Maison de ville avec petit jardin.'},
 ecolehp:{c:2,n:'École maternelle des Hauts-Pavés',cat:'École',city:'nantes',ad:'20 rue des Hauts-Pavés, Nantes',x:64,y:30,st:'Rue des Hauts-Pavés',img:'toys',h:'Lundi – vendredi : 8 h 20 – 16 h 30',kw:'ecole maternelle',rv:[['Parent d’élève',5,'il y a 6 mois','Équipe adorable. La kermesse était géniale.']]},
 bouffay:{c:2,n:'Crêperie Le Bouffay',cat:'Crêperie',city:'nantes',ad:'5 place du Bouffay, Nantes',x:30,y:48,st:'Place du Bouffay',img:'nantes',r:4.5,nr:880,h:'Tous les jours : 12 h – 14 h, 19 h – 22 h',kw:'creperie',
  rv:[['Yanis M.',5,'il y a 1 an','Notre crêperie du mois, en famille. Le petit adore la crêpe chocolat.'],['Anne-Sophie R.',4,'il y a 2 semaines','Bonnes galettes.']]},
 stmichel:{c:2,n:'Rue Saint-Michel',cat:'Rue',city:'rennes',ad:'Rue Saint-Michel, Rennes',x:44,y:30,st:'Rue Saint-Michel',img:'rennes',kw:'lina yanis appartement',info:'Rue animée du centre de Rennes. L’appartement de Lina et Yanis s’y trouve.'},

 ensa:{c:3,n:'École d’architecture — atelier maquettes',cat:'École supérieure',city:'paris',ad:'Quai de la Seine, Paris',x:22,y:50,st:'Quai de la Seine',img:'archi',h:'Ouvert 24 h/24 jusqu’au 22 déc. (rendus)',kw:'archi emma',rv:[['Jules F.',5,'il y a 2 jours','On dort ici jusqu’au 22. Le café est offert, c’est déjà ça.']]},

 voile:{c:4,n:'La Voile Bleue',cat:'Restaurant · fruits de mer',city:'nice',ad:'Promenade des Anglais, Nice',x:46,y:44,st:'Promenade des Anglais',img:'nice',r:4.6,nr:1204,h:'Tous les soirs : 19 h – 23 h',kw:'restaurant terrasse',
  rv:[['Maxime R.',5,'sam. 12 déc.','[[Dîner parfait avec C. ❤️ Table en terrasse, coucher de soleil sur la baie. On reviendra|voile]].'],['Sam N.',5,'il y a 1 semaine','Meilleure terrasse de la Promenade.'],['Inge K.',3,'il y a 1 mois','Belle vue, service lent.']]},
 lyonctr:{c:4,n:'Centre de congrès de Lyon',cat:'Centre de conférences',city:'lyon',ad:'Quai Charles-de-Gaulle, Lyon',x:54,y:24,st:'Quai Charles-de-Gaulle',img:'lyon',h:'Selon les événements',kw:'seminaire congres',info:'Événements du 12 et 13 décembre : aucun.'},

 capit:{c:5,n:'Capitainerie du port de commerce',cat:'Administration portuaire',city:'havre',ad:'Quai de l’Europe, Le Havre',x:38,y:40,st:'Quai de l’Europe',img:'palais2',h:'Lundi – vendredi : 8 h – 17 h',kw:'port taxe capitainerie',
  info:'[[Droits de port : payés uniquement par les armateurs, sur facture. Aucun paiement par virement à un particulier|port]].',
  rv:[['Gérard P.',5,'il y a 1 mois','Venu payer une « taxe » pour un ami marin rencontré en ligne : ici on m’a gentiment expliqué que c’était une arnaque. Merci à eux.']]},
 museepl:{c:5,n:'Musée des Paquebots',cat:'Musée',city:'havre',ad:'Boulevard Clemenceau, Le Havre',x:62,y:30,st:'Boulevard Clemenceau',img:'wheel',r:4.4,nr:640,h:'Mercredi – dimanche : 10 h – 18 h',kw:'musee barre a roue',
  rv:[['Lucienne M.',4,'il y a 2 mois','La barre à roue du Belle-Aurore est superbe… je l’avais déjà vue en photo de profil d’un « capitaine » sur internet 🙄']]},
 dijon:{c:5,n:'Domicile d’Odette',cat:'Adresse',city:'dijon',ad:'Rue Monge, Dijon',x:44,y:32,st:'Rue Monge',kw:'odette',info:'Odette habite ici. Le « capitaine » dit vouloir venir « pour Noël ».'},

 ecumepl:{c:6,n:'Résidence L’Écume',cat:'Résidence d’artistes',city:'belle',ad:'Pointe de Kerdonis, Locmaria, Belle-Île-en-Mer',x:70,y:40,st:'Pointe de Kerdonis',img:'cliffs',r:4.9,nr:38,kw:'residence artistes',
  info:'[[Pas de réseau mobile sur place. L’accueil répond au téléphone fixe : 02 61 91 04 27, de 12 h à 14 h et de 19 h à 21 h|ecumepl]].',
  rv:[['Ancien résident',5,'il y a 1 an','Dix jours sans réseau, face aux falaises. Le seul téléphone est le fixe de l’accueil, et c’est très bien comme ça.']]},
 lepalais:{c:6,n:'Port du Palais',cat:'Port',city:'belle',ad:'Le Palais, Belle-Île-en-Mer',x:30,y:28,st:'Quai de l’Acadie',img:'palais',kw:'port bateau',info:'Arrivée des bateaux de Quiberon (45 min de traversée).'},
 gareq:{c:6,n:'Gare maritime de Quiberon',cat:'Gare maritime',city:'quiberon',ad:'Port Maria, Quiberon',x:48,y:46,st:'Port Maria',img:'palais2',h:'Départs pour Le Palais : 8 h 30, 11 h, 16 h 30',kw:'bateau ferry'}
};
let mq='',mSel=null,mSv=false,mFrom='';
const plOn=()=>Object.keys(PL).filter(k=>PL[k].c<=Math.max(S.arrived,0));
function mSearch(q){const tk=norm(q).split(' ').filter(w=>w.length>1&&!STOP.has(w));if(!tk.length)return [];
  return plOn().filter(k=>{const p=PL[k],hay=norm([p.n,p.cat,p.ad,CITY[p.city].n,p.kw||'',p.st].join(' '));return tk.every(w=>hay.includes(w))})}
function rnd(seed){let s=num(seed);return()=>(s=(s*1103515245+12345)>>>0)/4294967296}
function mapSVG(city,sel){
  const R=rnd(city),c=CITY[city],W=100,H=64;let s=`<rect width="${W}" height="${H}" fill="#eee9df"/>`;
  for(let i=0;i<7;i++)s+=`<rect x="${(R()*90).toFixed(1)}" y="${(R()*56).toFixed(1)}" width="${(6+R()*12).toFixed(1)}" height="${(4+R()*8).toFixed(1)}" rx="1.5" fill="#cfe5c0"/>`;
  if(c.w==='river'){const y=10+R()*40;s+=`<path d="M-2 ${y.toFixed(1)} C 25 ${(y-9+R()*18).toFixed(1)}, 60 ${(y-9+R()*18).toFixed(1)}, 102 ${(y-6+R()*12).toFixed(1)}" stroke="#a9d0ea" stroke-width="5" fill="none"/>`}
  if(c.w==='sea')s+=`<path d="M0 ${H-10} Q 30 ${H-16} 60 ${H-12} T 100 ${H-14} V ${H} H 0 Z" fill="#a9d0ea"/>`;
  if(c.w==='isle')s=`<rect width="${W}" height="${H}" fill="#a9d0ea"/><path d="M8 30 C 14 8, 50 6, 72 14 S 98 34, 88 48 S 40 62, 22 54 S 2 44, 8 30Z" fill="#e7e3d4" stroke="#d6cfb8"/>`;
  const rd=(d,w,col)=>`<path d="${d}" stroke="#d6d0c2" stroke-width="${w+.8}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${col||'#fff'}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  if(c.w!=='isle'){for(let x=6;x<W;x+=9+R()*7)s+=rd(`M${x.toFixed(1)} -1 L ${(x+R()*8-4).toFixed(1)} ${H+1}`,1.1);
    for(let y=5;y<H;y+=7+R()*6)s+=rd(`M-1 ${y.toFixed(1)} L ${W+1} ${(y+R()*6-3).toFixed(1)}`,1.1);
    s+=rd(`M-1 ${(H*.35+R()*10).toFixed(1)} L ${W+1} ${(H*.55+R()*10).toFixed(1)}`,2.4,'#fbe7a1')}
  else s+=rd('M18 40 C 30 30, 50 26, 76 36',1.4)+rd('M30 28 L 40 52',1);
  const pl=plOn().filter(k=>PL[k].city===city),seen=new Set();
  for(const k of pl){const p=PL[k];if(!seen.has(p.st)){seen.add(p.st);s+=rd(`M${p.x-22} ${p.y+2.2} L ${p.x+22} ${p.y+2.2}`,1.8);s+=`<text x="${p.x-20}" y="${p.y+5.6}" font-size="2.2" fill="#6b6b73">${esc(p.st)}</text>`}}
  for(const k of pl){const p=PL[k],on=k===sel;s+=`<g class="pin${on?' on':''}" data-pl="${k}" transform="translate(${p.x} ${p.y})"><path d="M0 0 C -3 -3.4, -3.2 -7.4, 0 -7.6 C 3.2 -7.4, 3 -3.4, 0 0Z" fill="${on?'#e5484d':'#d9534f'}" stroke="#fff" stroke-width=".5"/><circle cy="-5" r="1.1" fill="#fff"/>${on?`<text y="-9" text-anchor="middle" font-size="2.6" font-weight="700" fill="#1b1b1f" stroke="#fff" stroke-width=".6" paint-order="stroke">${esc(p.n)}</text>`:''}</g>`}
  return `<svg class="msvg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">${s}</svg><div class="mcity">${esc(c.n)}</div>`;
}
function facade(f){
  const fl=f.fl,W=160,H=120,house=fl<=2,fh=house?24:Math.min(18,86/(fl+1)),bw=house?96:120,bx=(W-bw)/2,gy=H-20,top=gy-fh*(fl+1);
  let s=`<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fb3cf"/><stop offset="1" stop-color="#d9e4ea"/></linearGradient><linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6f8796"/><stop offset=".5" stop-color="#2d3b45"/><stop offset="1" stop-color="#43535e"/></linearGradient><linearGradient id="wall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${f.col}"/><stop offset=".85" stop-color="${f.col}"/><stop offset="1" stop-color="#00000022"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#sky)"/><rect x="0" y="${top+10}" width="${bx-4}" height="${gy-top}" fill="#b9ada0"/><rect x="${bx+bw+4}" y="${top+6}" width="${W}" height="${gy-top}" fill="#a99d8f"/>`;
  s+=`<rect x="${bx}" y="${top}" width="${bw}" height="${gy-top}" fill="url(#wall)"/>`;
  for(let y=top+3;y<gy;y+=3.2)s+=`<line x1="${bx}" x2="${bx+bw}" y1="${y}" y2="${y}" stroke="#00000010" stroke-width=".4"/>`;
  s+=house?`<path d="M${bx-4} ${top} L${W/2} ${top-22} L${bx+bw+4} ${top}Z" fill="#5f5a5a"/><rect x="${W/2+14}" y="${top-20}" width="7" height="12" fill="#8a6e5a"/>`:`<rect x="${bx-3}" y="${top-5}" width="${bw+6}" height="5" fill="#6d6259"/><path d="M${bx} ${top-5} L${bx+8} ${top-15} H${bx+bw-8} L${bx+bw} ${top-5}Z" fill="#596572"/>`;
  const nw=house?3:4,gap=bw/nw;
  for(let r=0;r<fl;r++)for(let i=0;i<nw;i++){const x=bx+gap*i+gap*.27,w=gap*.46,y=top+fh*r+fh*.18,h=fh*.6;
    s+=`<rect x="${x-1.2}" y="${y-1.2}" width="${w+2.4}" height="${h+2.4}" fill="#efe9de"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#gl)"/><line x1="${x+w/2}" x2="${x+w/2}" y1="${y}" y2="${y+h}" stroke="#efe9de" stroke-width=".8"/><line x1="${x}" x2="${x+w}" y1="${y+h*.38}" y2="${y+h*.38}" stroke="#efe9de" stroke-width=".6"/>`;
    if(!house&&(r===1||r===fl-1))s+=`<rect x="${x-3}" y="${y+h-3}" width="${w+6}" height="4" fill="none" stroke="#2a2a2a" stroke-width=".6"/>${Array.from({length:7},(_,j)=>`<line x1="${x-3+j*(w+6)/6}" x2="${x-3+j*(w+6)/6}" y1="${y+h-3}" y2="${y+h+1}" stroke="#2a2a2a" stroke-width=".4"/>`).join('')}`;
    if((r*7+i*3+fl)%5===0)s+=`<rect x="${x+1}" y="${y+1}" width="${w/2-1.5}" height="${h-2}" fill="#d9c7a0" opacity=".55"/>`}
  const dx=W/2-9;s+=`<rect x="${bx}" y="${gy-fh}" width="${bw}" height="${fh}" fill="#00000012"/><path d="M${dx} ${gy} V${gy-fh+6} a9 9 0 0118 0 V${gy}Z" fill="#3b2a20"/><line x1="${W/2}" x2="${W/2}" y1="${gy-fh+4}" y2="${gy}" stroke="#2a1d16" stroke-width=".6"/>
  <rect x="${dx+21}" y="${gy-fh+4}" width="8" height="5.4" rx=".6" fill="#1f4e8c" stroke="#fff" stroke-width=".4"/><text x="${dx+25}" y="${gy-fh+8.3}" font-size="3.8" fill="#fff" text-anchor="middle" font-weight="700" font-family="sans-serif">${esc(f.num)}</text>`;
  if(f.box)s+=`<rect x="${dx-22}" y="${gy-fh+8}" width="18" height="11" rx="1" fill="#2f5d3a" stroke="#1d3a24" stroke-width=".5"/><rect x="${dx-20.5}" y="${gy-fh+10}" width="15" height="3.2" fill="#f4f1e8"/><text x="${dx-13}" y="${gy-fh+12.2}" font-size="1.55" text-anchor="middle" fill="#111" font-weight="700" font-family="sans-serif">${esc(f.box)}</text><rect x="${dx-18}" y="${gy-fh+15}" width="10" height="1" fill="#1d3a24"/>`;
  s+=`<rect y="${gy}" width="${W}" height="5" fill="#bdb8ae"/><rect y="${gy+5}" width="${W}" height="1.2" fill="#8d877c"/><rect y="${gy+6.2}" width="${W}" height="${H}" fill="#6e6f72"/>${Array.from({length:6},(_,i)=>`<rect x="${i*30+6}" y="${gy+12}" width="14" height="1.2" fill="#e8e8e8" opacity=".7"/>`).join('')}
  <rect x="${bx-10}" y="${gy-34}" width="1.4" height="34" fill="#2b2b2b"/><path d="M${bx-12} ${gy-34} h6 l-1.5 -4 h-3z" fill="#2b2b2b"/><circle cx="${bx+bw+12}" cy="${gy-20}" r="10" fill="#5d7a4a"/><circle cx="${bx+bw+18}" cy="${gy-26}" r="8" fill="#6c8a55"/><rect x="${bx+bw+13}" y="${gy-12}" width="2" height="12" fill="#5a4636"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" class="fsvg" preserveAspectRatio="xMidYMid slice">${s}</svg>`;
}
function hav(a,b){const r=Math.PI/180,dl=(b.lat-a.lat)*r,dn=(b.lon-a.lon)*r,x=Math.sin(dl/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dn/2)**2;return 12742*Math.asin(Math.sqrt(x))}
const hm=h=>{const m=h*60<5?Math.max(1,Math.round(h*60)):Math.round(h*60/5)*5;return m<60?m+' min':Math.floor(m/60)+' h '+String(m%60).padStart(2,'0')};
function route(a,b){const A=PL[a],B=PL[b];
  if(A.city===B.city){const d=Math.hypot(A.x-B.x,A.y-B.y)*(A.st===B.st?1.75:40);return [[`${d<1000?Math.round(d)+' m':(d/1000).toFixed(1).replace('.',',')+' km'}`,'À pied',hm(Math.max(1,d)/4800)],['','Voiture',hm(d/22000+.05)]]}
  const isl=[A.city,B.city].some(c=>c==='belle'),km=hav(CITY[A.city],CITY[B.city])*1.25,out=[[Math.round(km)+' km','Voiture'+(isl?' + bateau':''),hm(km/85+(isl?.9:0))]];
  if(km>120)out.push(['','Train'+(isl?' + bateau':''),hm(km/165+.4+(isl?1.4:0))]);return out}
function rPlans(b){
  const res=mq.trim()?mSearch(mq):[],p=mSel&&PL[mSel],city=p?p.city:(res[0]&&PL[res[0]].city)||'paris';
  let side='';
  if(p){
    side+=`<button class="mbk" data-pl="">${SV.back} ${mq.trim()?'Résultats':'Retour'}</button><div class="mcard">${p.img?`<div class="mimg"><img src="photos/${p.img}.jpg" alt=""></div>`:''}<h2>${esc(p.n)}</h2><div class="mcat">${esc(p.cat)}${p.r?` · <b>${String(p.r).replace('.',',')}</b> <span class="stars">${'★'.repeat(Math.round(p.r))}${'☆'.repeat(5-Math.round(p.r))}</span> (${p.nr})`:''}</div>
    <div class="mrow">📍 ${esc(p.ad)}</div>${p.h?`<div class="mrow">🕒 ${rich(p.h)}</div>`:''}${p.info?`<div class="mrow">ℹ️ ${rich(p.info)}</div>`:''}
    <div class="mbt">${p.sv?`<button class="tbtn" data-msv="1">👁 Vue de la rue</button>`:''}<label class="mfrom">Itinéraire depuis <select id="mFrom"><option value="">choisir…</option>${plOn().filter(k=>k!==mSel).map(k=>`<option value="${k}" ${mFrom===k?'selected':''}>${esc(PL[k].n)} · ${esc(CITY[PL[k].city].n)}</option>`).join('')}</select></label></div>
    ${mFrom&&PL[mFrom]?`<div class="mroute">${route(mFrom,mSel).map(([d,m,t])=>`<div><b>${t}</b><span>${m}${d?' · '+d:''}</span></div>`).join('')}</div>`:''}
    ${p.rv?`<h4>Avis</h4>${p.rv.map(([a,n,w,t])=>`<div class="mrv"><div><span class="av" style="background:${hcol(a)}">${esc(a.slice(0,1))}</span><b>${esc(a)}</b><span class="stars">${'★'.repeat(n)}${'☆'.repeat(5-n)}</span><small>${esc(w)}</small></div><p>${rich(t)}</p></div>`).join('')}`:''}</div>`;
  }else if(mq.trim()){
    side+=res.length?res.map(k=>`<button class="mres" data-pl="${k}"><b>${esc(PL[k].n)}</b><small>${esc(PL[k].cat)} · ${esc(PL[k].ad)}</small></button>`).join(''):`<div class="wnone"><b>Aucun lieu trouvé</b><p class="hint">Essaie une adresse (« rue des Tanneurs »), le nom d’un commerce, ou une ville.</p></div>`;
  }else side+=`<div class="mhelp"><b>Rechercher un lieu</b><p class="hint">Une adresse, un commerce, une ville. Les fiches montrent les horaires, les avis publics et parfois la vue de la rue.</p></div>`;
  const sv=p&&mSv&&p.sv?`<div class="msv"><div class="msvt"><b>${esc(p.ad)}</b><span class="hint">Image : ${esc(p.sv.d)}</span><button data-msv="0" aria-label="Fermer">✕</button></div>${p.sv.f?facade(p.sv.f):`<div class="svi"><div class="svw"><img src="photos/${p.sv.img}.jpg" alt="">${p.sv.tag?`<span class="svtag">${esc(p.sv.tag)}</span>`:''}</div></div>`}<div class="msvc">${rich(p.sv.t)}</div></div>`:'';
  b.innerHTML=`<div class="plans"><form class="msf" id="mF"><input id="mq" type="search" placeholder="Rechercher dans Plans" value="${esc(mq)}" aria-label="Rechercher dans Plans" autocomplete="off"><button aria-label="Rechercher">${SV.search}</button></form><div class="mwrap"><div class="mside sc">${side}</div><div class="mmap">${mapSVG(city,mSel)}</div>${sv}</div></div>`;
  b.querySelector('#mF').onsubmit=e=>{e.preventDefault();mq=b.querySelector('#mq').value.trim();const r=mSearch(mq);mSel=r.length===1?r[0]:null;mSv=false;mFrom='';track('recherche-plans');toTop('map');refresh('map')};
  const fs=b.querySelector('#mFrom');if(fs)fs.onchange=()=>{mFrom=fs.value;refresh('map')};
}


/* ---- Radio : musique du jeu + lecteur YouTube visible (chargé seulement à la demande) ---- */
const RAD_DEF='https://www.youtube.com/watch?v=BfLzTbn8uJU';
let radOpen=false,radMini=false,radUrl=(()=>{try{return localStorage.getItem('pistes-yt')||RAD_DEF}catch(e){return RAD_DEF}})(),radOn=false;
function ytEmbed(u){u=String(u).trim();let id=null,list=null;
  try{const x=new URL(u.startsWith('http')?u:'https://'+u);const h=x.hostname.replace(/^www\.|^m\.|^music\./,'');
    list=x.searchParams.get('list');
    if(h==='youtu.be')id=x.pathname.slice(1);else if(h==='youtube.com'||h==='youtube-nocookie.com'){id=x.searchParams.get('v');const m=x.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})/);if(m)id=m[1]}}catch(e){}
  if(id&&!/^[\w-]{11}$/.test(id))id=null;if(list&&!/^[\w-]+$/.test(list))list=null;
  if(!id&&!list)return null;
  const q=new URLSearchParams({autoplay:'1',playsinline:'1',rel:'0',enablejsapi:'1',loop:'1'});if(list)q.set('list',list);else q.set('playlist',id);
  return `https://www.youtube-nocookie.com/embed/${id||'videoseries'}?${q}`}
function rRadio(){
  let e=$('#radio');if(!radOpen){e?.remove();return}
  if(!e){e=document.createElement('div');e.id='radio';document.body.appendChild(e)}
  e.classList.toggle('mini',radMini);
  if(!e.dataset.ready){e.dataset.ready=1;
    e.innerHTML=`<div class="rdh"><b>♫ Radio</b><button data-rad="mini" aria-label="Réduire">–</button><button data-rad="close" aria-label="Fermer la radio">✕</button></div>
    <div class="rdb"><label class="rdl">Musique et pluie du jeu <input type="range" id="rdV" min="0" max="100" value="${Math.round(AU.vol*100)}"></label>
    <div class="rdyt"><div class="rdf" id="rdF">${radOn?'':`<button class="rdp" data-rad="play">▶ Lancer YouTube</button>`}</div>
    <form id="rdForm" class="rdu"><input id="rdU" type="url" inputmode="url" placeholder="Colle un lien YouTube" value="${esc(radUrl)}" aria-label="Lien YouTube"><button>OK</button></form>
    <p class="rdn">Vidéo YouTube : lecteur visible, comme l’exigent les règles de YouTube. La radio ne charge rien tant que tu n’appuies pas sur Lancer.</p></div></div>`;
    e.querySelector('#rdV').oninput=ev=>{AU.start();AU.setVol(ev.target.value/100)};
    e.querySelector('#rdForm').onsubmit=ev=>{ev.preventDefault();const u=e.querySelector('#rdU').value;if(!ytEmbed(u)){toast('Lien YouTube non reconnu');return}radUrl=u;try{localStorage.setItem('pistes-yt',u)}catch(x){}radPlay()};
  }
}
function radPlay(){const src=ytEmbed(radUrl);if(!src)return;radOn=true;track('radio-youtube');const f=$('#rdF');if(f)f.innerHTML=`<iframe src="${src}" title="Lecteur YouTube" allow="autoplay; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`}
function radioCmd(a){
  if(a==='open'){radOpen=!radOpen||radMini;radMini=false;if(!radOpen){radOn=false;$('#radio')?.remove()}else{AU.start();track('radio')}return rRadio()}
  if(a==='mini'){radMini=!radMini;return rRadio()}
  if(a==='close'){radOpen=false;radOn=false;$('#radio')?.remove();return}
  if(a==='play')return radPlay();
}


/* ---- Mise à jour en direct : version.json est relu toutes les 90 s ; si elle change, écran « terminal » ---- */
let verNow=null,verShown=false;
async function verGet(){try{const r=await fetch('version.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)return null;return await r.json()}catch(e){return null}}
async function verCheck(){if(verShown||document.hidden)return;const j=await verGet();if(!j||!j.v)return;if(verNow===null){verNow=j.v;return}if(j.v!==verNow){verShown=true;updScreen(j)}}
async function updScreen(j){
  track('maj-ecran');const o=document.createElement('div');o.id='upd';document.body.appendChild(o);
  const msg=(Array.isArray(j.msg)&&j.msg.length?j.msg:['Une mise à jour arrive sur le jeu','Nouveautés à venir','Bon jeu !']).map(x=>String(x).slice(0,120));
  o.innerHTML=`<div class="upw"><div class="uph"><span></span><span></span><span></span><b>pistes@serveur: ~</b></div><pre id="upT"></pre><div class="upb" hidden><button class="pbtn" id="upR">Recharger le jeu</button><button class="sbtn" id="upC">Continuer ma partie</button><p>Ta sauvegarde est conservée.</p></div></div>`;
  const T=o.querySelector('#upT'),w=ms=>new Promise(r=>setTimeout(r,ms)),put=async(t,sp=28)=>{for(const ch of t){T.textContent+=ch;if(ch!==' ')AU.click();await w(sp)}};
  const lines=['> connexion au serveur Pistes… OK','> déploiement de la version '+String(j.v).slice(0,24)+'…',...msg.map(x=>'> '+x)];
  for(const l of lines){await put(l+'\n',l.startsWith('> connexion')||l.startsWith('> déploiement')?14:42);await w(380)}
  for(let i=0;i<=20;i++){const bar='['+'█'.repeat(i)+'░'.repeat(20-i)+'] '+i*5+' %';T.textContent=T.textContent.replace(/\[[█░]+\] \d+ %$/,'');T.textContent+=bar;await w(90)}
  T.textContent+='\n> mise à jour prête.';o.querySelector('.upb').hidden=false;
  o.querySelector('#upR').onclick=()=>{save();location.reload()};
  o.querySelector('#upC').onclick=()=>{o.remove();verNow=j.v;verShown=false};
}
verCheck();setInterval(verCheck,90000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)verCheck()});

/* ================= ÉVÉNEMENTS ================= */
document.addEventListener('click',e=>{
  const t=e.target;let x;
  if((x=t.closest('.clue')))return addClue(x.dataset.k);
  if((x=t.closest('[data-rad]')))return radioCmd(x.dataset.rad);
  if(t.closest('[data-dmhome],[data-dml],[data-dmo],[data-cred]'))bt='flux';
  if((x=t.closest('[data-bt]'))){bt=x.dataset.bt;return refresh('flux')}
  if((x=t.closest('[data-wp]'))){wB.push([wq,wp]);wF=[];wp=x.dataset.wp;fLoad=true;toTop('flux');return refresh('flux')}
  if((x=t.closest('[data-wsug]'))){wB.push([wq,wp]);wF=[];wq=x.dataset.wsug;wp=null;fLoad=true;return refresh('flux')}
  if((x=t.closest('[data-whome]'))){wB.push([wq,wp]);wF=[];wq='';wp=null;return refresh('flux')}
  if((x=t.closest('[data-wnav]'))){const a=x.dataset.wnav;if(a==='back'&&wB.length){wF.push([wq,wp]);[wq,wp]=wB.pop()}else if(a==='fwd'&&wF.length){wB.push([wq,wp]);[wq,wp]=wF.pop()}fLoad=true;toTop('flux');return refresh('flux')}
  if((x=t.closest('[data-pl]'))){mSel=x.dataset.pl||null;mSv=false;mFrom='';toTop('map');return refresh('map')}
  if((x=t.closest('[data-msv]'))){mSv=x.dataset.msv==='1';return refresh('map')}
  if((x=t.closest('.men')))return profile(x.dataset.h);
  if((x=t.closest('.pl')))return profile(x.dataset.h);
  if((x=t.closest('[data-dmhome]'))||(x=t.closest('[data-dml]'))){fq='';if(fp!=='__dm')fNav('__dm');openApp('flux');return refresh('flux')}
  if((x=t.closest('[data-dmo]'))){const k=x.dataset.dmo;if(!S.dmSeen.includes(k)){S.dmSeen.push(k);save()}fq='';fNav('__dm:'+k);dmScroll=true;openApp('flux');return refresh('flux')}
  if((x=t.closest('[data-dmq]'))){const [k,i]=x.dataset.dmq.split('|');return dmAsk(k,+i)}
  if((x=t.closest('[data-tba]'))){tbA=x.dataset.tba||null;tbI=null;tbInf=false;toTop('tab');return refresh('tab')}
  if((x=t.closest('[data-tbi]'))){tbI=x.dataset.tbi===''?null:+x.dataset.tbi;tbInf=false;toTop('tab');return refresh('tab')}
  if((x=t.closest('[data-tbinf]'))){tbInf=!tbInf;return refresh('tab')}
  if((x=t.closest('[data-sell]'))){const k=x.dataset.sell,tl=TOOLS[k];S.tools=S.tools.filter(z=>z!==k);S.money+=tl.price;save();toast(tl.n+' revendu : +'+euro(tl.price));return refreshAll()}
  if((x=t.closest('[data-ft]'))){fTab=x.dataset.ft;return refresh('flux')}
  if((x=t.closest('[data-lb]'))){lbS=x.dataset.lb.split('|');lbS[1]=+lbS[1];return rLb()}
  if((x=t.closest('[data-lbn]'))){lbS[1]+=+x.dataset.lbn;return rLb()}
  if((x=t.closest('[data-lbx]'))||t.id==='lb'){lbS=null;return rLb()}
  if((x=t.closest('[data-cred]'))){fq='';if(fp!=='__credits')fNav('__credits');openApp('flux');return refresh('flux')}
  if((x=t.closest('[data-home]'))){if(fp||fq){fNav(null);fq=''}return refresh('flux')}
  if((x=t.closest('[data-nav]'))){const a=x.dataset.nav;if(a==='back'&&fBack.length){fFwd.push(fp);fp=fBack.pop()}else if(a==='fwd'&&fFwd.length){fBack.push(fp);fp=fFwd.pop()}if(a!=='rel')fq='';fLoad=true;toTop('flux');return refresh('flux')}
  if((x=t.closest('[data-fol]'))){const h=x.dataset.fol;fFol.has(h)?fFol.delete(h):fFol.add(h);return refresh('flux')}
  if((x=t.closest('[data-wc]'))){const w=x.closest('.win'),k=w.dataset.k,a=x.dataset.wc;if(a==='close'){w.remove();delete open[k]}else if(a==='min')w.hidden=true;else w.classList.toggle('max');return icons()}
  if((x=t.closest('[data-app]')))return openApp(x.dataset.app,!!x.dataset.bar);
  if((x=t.closest('[data-bin]')))return toast('La corbeille est vide.');
  if((x=t.closest('#srch'))){openApp('flux');return setTimeout(()=>open.flux?.querySelector('#fq')?.focus(),60)}
  if((x=t.closest('#startB')))return toast(`Session de ${nm()} · Niveau ${lvl()} · Solde ${euro(S.money)} · Réputation ${S.rep}/5`);
  if((x=t.closest('[data-mf]'))){mf=x.dataset.mf;S.sel=null;mailRd=false;toTop('mail');return refresh('mail')}
  if((x=t.closest('[data-m]'))){S.sel=x.dataset.m;if(mf==='in'&&!S.read.includes(S.sel))S.read.push(S.sel);mailRd=true;save();refresh('mail');open.mail&&(open.mail.querySelector('.mr').scrollTop=0);icons();return}
  if((x=t.closest('[data-back]'))){mailRd=false;return refresh('mail')}
  if((x=t.closest('[data-rep]'))){const f=open.mail?.querySelector('#repF');if(f){f.scrollIntoView({behavior:'smooth',block:'start'});f.querySelector('select')?.focus({preventScroll:true})}else toast('Pas besoin de répondre à ce message.');return}
  if((x=t.closest('[data-mt]')))return toast({arch:'Gardé dans la boîte : tu pourrais en avoir besoin.',del:'Mieux vaut garder ce mail pour l’enquête.',flag:'Message marqué comme important.',fwd:'Ce mail est confidentiel : on ne le transfère pas.'}[x.dataset.mt]);
  if((x=t.closest('[data-nb]'))){nbSel=+x.dataset.nb;toTop('carnet');return refresh('carnet')}
  if((x=t.closest('[data-run]')))return runTool(x.dataset.run,x.dataset.ph);
  if((x=t.closest('[data-arch]'))){S.rev.push(x.dataset.arch+':arch');save();toast('Archives : publications supprimées retrouvées');return refresh('flux')}
  if((x=t.closest('[data-shop]')))return S.scene==='pc'?toast('Les outils s’achètent sur ton téléphone : clique sur « Se lever », puis ouvre ton téléphone depuis le canapé.'):openPhone();
  if((x=t.closest('[data-phn]'))){const a=x.dataset.phn;return a==='next'?nextDay():a==='save'?svPanel():closePhone()}
  if((x=t.closest('[data-buy]'))){const k=x.dataset.buy,tl=TOOLS[k];if(S.money<tl.price||lvl()<tl.lvl)return;S.money-=tl.price;S.tools.push(k);save();toast(tl.n+' installé !');return refreshAll()}
  if((x=t.closest('[data-hint]'))){const k=+x.dataset.hint;S.hints[k]=(S.hints[k]||0)+1;save();refreshAll();return}
  if((x=t.closest('[data-go]')))return goPC();
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.closest('.men'))profile(e.target.dataset.h)});
document.addEventListener('input',e=>{const t=e.target;if(t.matches?.('#repF .rqi')&&t.classList.contains('bad')){t.classList.remove('bad');const n=t.nextElementSibling;if(n?.classList.contains('rst'))n.remove()}});
document.addEventListener('change',e=>{const t=e.target;if(t.matches?.('#repF select')){t.classList.remove('ok','bad');const n=t.nextElementSibling;if(n?.classList.contains('rst'))n.remove()}});
function tryLock(f){const id=f.dataset.lk,L=LOCKS[id],v=norm(f.querySelector('input').value);if(!v)return;
  if(L.ans.map(norm).includes(norm(v))||L.ans.map(norm).includes(v.replace(/\s/g,''))){S.locks=S.locks||[];S.locks.push(id);
    for(const m of L.open.matchAll(/\|(\w+)\]\]/g))if(CL[m[1]]&&!has(m[1]))S.clues.push(m[1]);
    track('cadenas-'+id);save();AU.chime();toast('🔓 Ouvert ! Indice ajouté au carnet');refreshAll();return}
  f.classList.remove('shake');void f.offsetWidth;f.classList.add('shake');try{navigator.vibrate?.([60,40,60])}catch(e){}AU.buzz();
  const i=f.querySelector('input');i.select();toast('Ça ne s’ouvre pas…');track('cadenas-rate-'+id)}
document.addEventListener('submit',e=>{const lf=e.target.closest('.lock');if(lf){e.preventDefault();tryLock(lf);return}const f=e.target.closest('.rep');if(f){e.preventDefault();submit(f)}});
$('#leave').onclick=leavePC;
$('#bStart').onclick=()=>{AU.start();track(S.started?'partie-reprise':'partie-lancee');$('#title').hidden=true;S.started=true;save();if(!S.look)return openCreator();if(S.scene==='pc')showPC(false);else aptIdle()};
$('#bLook').onclick=()=>{AU.start();S.started=true;R().pause?.(false);if(S.scene==='pc'){S.scene='apt';save();init()}openCreator()};
$('#bSave').onclick=()=>svPanel();
$('#bNew').onclick=()=>{if(!confirm('Commencer une nouvelle partie ? Ta partie actuelle sera remplacée. Garde ton code de sauvegarde avant (bouton « Sauvegarde »).'))return;AU.start();track('nouvelle-partie');try{localStorage.removeItem(KEY)}catch(e){}S=fresh();S.started=true;save();$('#title').hidden=true;init();openCreator()};
$('#bAgain').onclick=()=>{try{localStorage.removeItem(KEY)}catch(e){}S=fresh();S.started=true;save();$('#end').hidden=true;closeAll();$('#pc').classList.remove('on');document.body.classList.remove('pcon');init();openCreator()};
$('#bStay').onclick=()=>{$('#end').hidden=true};

/* ================= CRÉATION DU PERSONNAGE ================= */
const PRESETS=[
 {name:'Alex',fem:0,skin:'#e8b993',hair:'court',hairC:'#16110e',beard:3,glasses:1,eyes:'#4a2e1c',top:'bomber',topC:'#1c1d22',trim:'#5ef0a0',pants:'noir',shoes:'noires'},
 {name:'Léo',fem:0,skin:'#f0c8a8',hair:'meche',hairC:'#5a3820',beard:0,glasses:0,eyes:'#3a2414',top:'veste',topC:'#5b6148',trim:'',pants:'jean',shoes:'baskets'},
 {name:'Malik',fem:0,skin:'#7a4a30',hair:'boucles',hairC:'#120c0a',beard:1,glasses:0,eyes:'#24150c',top:'sweat',topC:'#2f6b4a',trim:'',pants:'noir',shoes:'baskets'},
 {name:'Sam',fem:1,skin:'#f3d2b8',hair:'long',hairC:'#6b4428',beard:0,glasses:0,eyes:'#4f6f3a',top:'veste',topC:'#3d5a86',trim:'',pants:'noir',shoes:'baskets'},
 {name:'Yuna',fem:1,skin:'#ecc9a6',hair:'carre',hairC:'#0e0c0c',beard:0,glasses:1,eyes:'#2a1a10',top:'sweat',topC:'#c9573f',trim:'',pants:'jean',shoes:'baskets'},
 {name:'Nora',fem:1,skin:'#9a6544',hair:'queue',hairC:'#1a110c',beard:0,glasses:0,eyes:'#3a2414',top:'pull',topC:'#d4a03c',trim:'',pants:'beige',shoes:'bottes'}
];
const OPT={
 skin:['#f3d2b8','#e8b993','#d9a37c','#9a6544','#7a4a30','#4a2c1e'],
 hair:[['court','Court'],['meche','Mèche'],['boucles','Bouclé'],['long','Long'],['carre','Carré'],['queue','Queue-de-cheval'],['chignon','Chignon'],['rase','Rasé']],
 hairC:['#0e0c0c','#2a1a10','#5a3820','#8a5a30','#b8743a','#d8c09a','#7a2f2f'],
 beard:[[0,'Aucune'],[1,'Courte'],[2,'Fournie'],[3,'Bouc']],
 glasses:[[0,'Sans lunettes'],[1,'Lunettes']],
 eyes:['#24150c','#4a2e1c','#4f6f3a','#3d6c8f','#6b6b6b'],
 top:[['bomber','Bomber'],['veste','Veste'],['sweat','Sweat'],['pull','Pull']],
 topC:['#1c1d22','#5b6148','#2f6b4a','#3d5a86','#c9573f','#d4a03c','#e9e4da','#7a5ac9'],
 pants:[['jean','Jean'],['noir','Noir'],['beige','Beige'],['cargo','Cargo']],
 shoes:[['baskets','Baskets blanches'],['noires','Baskets noires'],['bottes','Bottes']],
 fem:[[0,'Garçon'],[1,'Fille']]
};
let L=null;
function openCreator(){
  R().pause?.(false);
  L=Object.assign({},S.look||PRESETS[0]);
  $('#title').hidden=true;$('#hud').hidden=true;$('#say').hidden=true;$('#creator').hidden=false;
  R().creator?.(true);R().setLook?.(L);rCreator();
}
function rCreator(){
  const sw=(k,arr)=>`<div class="sw">${arr.map(c=>`<button style="background:${c}" class="${L[k]===c?'on':''}" data-set="${k}" data-v="${c}" aria-label="${c}"></button>`).join('')}</div>`;
  const ch=(k,arr)=>`<div class="chs">${arr.map(([v,t])=>`<button class="${L[k]===v?'on':''}" data-set="${k}" data-v="${v}">${t}</button>`).join('')}</div>`;
  $('#crBody').innerHTML=`<div class="pres">${PRESETS.map((p,i)=>`<button data-pre="${i}" class="${L.name===p.name&&L.hair===p.hair?'on':''}"><span style="background:linear-gradient(135deg,${p.skin} 50%,${p.topC} 50%)"></span><b>${p.name}</b></button>`).join('')}</div>
  <div class="lab">Personnage</div>${ch('fem',OPT.fem)}
  <label class="lab" for="crName">Prénom</label><input id="crName" maxlength="14" value="${esc(L.name)}">
  <div class="lab">Peau</div>${sw('skin',OPT.skin)}
  <div class="lab">Coiffure</div>${ch('hair',OPT.hair)}
  <div class="lab">Couleur des cheveux</div>${sw('hairC',OPT.hairC)}
  <div class="lab">Barbe et lunettes</div>${ch('beard',OPT.beard)}${ch('glasses',OPT.glasses)}
  <div class="lab">Yeux</div>${sw('eyes',OPT.eyes)}
  <div class="lab">Haut</div>${ch('top',OPT.top)}${sw('topC',OPT.topC)}
  <div class="lab">Pantalon et chaussures</div>${ch('pants',OPT.pants)}${ch('shoes',OPT.shoes)}
`;
  $('#crName').oninput=e=>{L.name=e.target.value.trim()||'Alex'};
}
let lookT=0;
$('#crBody').addEventListener('click',e=>{
  const p=e.target.closest('[data-pre]'),b=e.target.closest('[data-set]');
  if(p)L=Object.assign({},PRESETS[+p.dataset.pre]);
  else if(b){const k=b.dataset.set,v=b.dataset.v;L[k]=/^(beard|fem|glasses)$/.test(k)?+v:v;if(k==='fem'&&L.fem&&L.beard)L.beard=0}
  else return;
  rCreator();clearTimeout(lookT);lookT=setTimeout(()=>R().setLook?.(L),30);
});
$('#crFace').onclick=()=>{const f=$('#crFace');const face=f.dataset.v!=='face';f.dataset.v=face?'face':'body';f.textContent=face?'Voir en pied':'Voir le visage';R().creatorView?.(face?'face':'body')};
$('#crGo').onclick=()=>{track('perso-choisi');
  S.look=Object.assign({},L);save();$('#creator').hidden=true;$('#hud').hidden=false;
  R().creator?.(false);$('#sayAv').textContent=nm()[0].toUpperCase();aptIdle();
};

/* ================= DÉMARRAGE ================= */
function bindRoom(){
  const r=window.Room;if(!r)return;
  r.onSay=t=>{if(S.scene==='apt'&&!busy&&!arriving)say(t,[['Ok',aptIdle]])};
  r.onMonitor=()=>{if(S.scene==='apt')goPC()};
  r.onStep=()=>AU.step();
  if(S.look)r.setLook(S.look);
  init();
  if(!$('#creator').hidden){r.creator(true);r.setLook(L)}
}
function init(){
  R().pause?.(false);hud();busy=false;arriving=false;
  if(S.scene==='pc'){R().placeDesk();R().setScreen('on')}
  else{R().setScreen(S.notify?'mail':'off');R().setNotify(S.notify)}
}
let playSec=0;setInterval(()=>{if(document.visibilityState==='visible'&&S.started){playSec+=10;const m=playSec/60;if([5,15,30,60].includes(m))track('temps-'+m+'min')}},10000);
function start(d){
  if(d&&d.v)S=Object.assign(fresh(),d);
  else{try{let j=null;try{j=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}if(!j||!j.v)j=JSON.parse(localStorage.getItem(KEYB)||'null');if(j&&j.v){S=Object.assign(fresh(),j);S.clues=S.clues.filter(k=>CL[k]);S.seen=S.seen.filter(h=>P[h]);S.dmSeen=S.dmSeen.filter(k=>DMS[k]);for(let k=0;k<=Math.min(S.arrived,CASES.length-1);k++)for(const m of CASES[k].mails)if(!S.inbox.includes(m))S.inbox.push(m);
   {const k=S.case,r=S.rp?.[k];S.hfree=S.hfree||{};if(r&&r.ra&&r.rp!==false&&r.rp2!==false&&r.msg&&(S.hints[k]||0)>(S.hfree[k]||0)){S.hfree[k]=S.hints[k];setTimeout(()=>toast('Désolé pour le bug du rapport ! Tes indices de cette affaire sont remboursés : prime complète.'),4000)}if(r&&r.ra&&r.rp!==false&&r.rp2!==false)delete r.msg}}}catch(e){}}
  window.claude?.hot?.snapshot?.(()=>S);
  init();
  if(window.Room)bindRoom();else addEventListener('room-ready',bindRoom);
  setTimeout(()=>{if(!window.Room){const l=$('#loading');if(l)l.textContent='La 3D n’a pas pu démarrer sur cet appareil. Le jeu reste jouable.'}},15000);
  if(S.started){$('#bStart').textContent='Continuer';$('#bNew').hidden=false}
  if(S.look){$('#bLook').hidden=false;$('#sayAv').textContent=nm()[0].toUpperCase()}
}
$('#bubble').onclick=()=>goPC();
$('#snd').onclick=()=>{AU.start();$('#snd').textContent=AU.toggle()?'Son : oui':'Son : non'};
document.addEventListener('click',e=>{if(e.target.closest('#pc button'))AU.click()},true);
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}
