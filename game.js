{
/* ================= DONNÉES ================= */
const TOOLS={
  meta:{n:'Méta',d:'Lit les métadonnées des photos : date, heure, lieu, appareil.',price:200,lvl:2,col:'#1f7a8c'},
  loupe:{n:'Loupe',d:'Recherche d’image inversée : trouve où une photo a déjà été publiée.',price:250,lvl:2,col:'#e0a52a'},
  arch:{n:'Archives',d:'Retrouve les publications publiques supprimées qui avaient été archivées.',price:400,lvl:3,col:'#7a5ac9'}
};
const CASES=[
 {t:'Le compte anonyme',cl:'Inès Moreau',mails:['c0','w0'],q:'Qui se cache derrière @ombre_du_7 ?',opts:['Hugo Delattre, son ex','Margaux Bensaïd, sa collègue','Théo Lambert, son voisin'],ans:2,proof:['pist2','face'],need:'Il me faut un élément qui relie directement ce compte à une personne précise : un détail que seuls eux deux partagent. Regardez ce que @ombre_du_7 raconte sur lui-même (son chat, son appareil photo, l’endroit d’où il me voit…) et cherchez le même détail sur le profil de votre suspect.',reward:250,day:'Lundi 14 déc.',time:'22:40',
  hints:['Commence par vérifier où se trouvent les proches d’Inès cités dans ses publications.','Hugo et Margaux ont un alibi solide. Reste quelqu’un qui habite tout près.','@ombre_du_7 parle de son chat. Cherche ce prénom sur un autre profil.']},
 {t:'Les jeudis de Julien',cl:'Sophie Roche',mails:['c1'],q:'Que fait Julien le jeudi soir ?',opts:['Il voit une autre femme','Il va vraiment à la salle de sport','Il prend des cours de cuisine en secret','Il joue au poker'],ans:2,proof:['surprise','note10','camille'],need:'Il me faut quelque chose qui dise clairement ce qu’il prépare le jeudi et pourquoi : une publication du lieu lui-même, ou quelque chose qu’il a écrit de sa main.',tool:'meta',reward:300,day:'Mardi 15 déc.',time:'21:15',
  hints:['Sophie t’a donné accès à la tablette familiale : ouvre l’app Tablette (dans le dock). Regarde les infos des photos, l’agenda et les notes.','La photo de jeudi a été prise à une adresse précise. Ce lieu a un compte Flux.','Lis les notes de la tablette et les publications de l’atelier : l’une parle d’un élève du jeudi.']},
 {t:'La console fantôme',cl:'Marc Dumas',mails:['c2'],q:'Qui est vraiment @retro_deals_92 ?',opts:['Lucas Vintimille, le boutiquier','Kevin Morel, le gardien du club','L’homme de la photo de profil'],ans:1,proof:['collec','tel2'],need:'Il me faut un lien direct entre l’annonce et cette personne : la même photo publiée ailleurs, ou le même numéro de téléphone.',tool:'loupe',reward:350,day:'Mercredi 16 déc.',time:'23:05',
  hints:['Les photos du vendeur ont peut-être déjà servi ailleurs. Il te faut l’outil Loupe.','Le vendeur ne vend pas le samedi : il va au match. Va voir ce club.','Compare le numéro de téléphone de l’annonce avec celui donné par le club.']},
 {t:'Disparu au lendemain',cl:'Lina Haddad',mails:['c3'],q:'Qu’est-il vraiment arrivé à Yanis ?',opts:['Il est parti refaire sa vie seul à l’étranger','Il menait une double vie : une compagne et un fils de 4 ans à Nantes','Il a eu un accident et personne n’a prévenu Lina','Il est retourné s’occuper de sa mère malade à Nantes'],ans:1,proof:['garnier','noe','retour','compte2'],need:'Il me faut quelque chose de concret : où il vit maintenant, et avec qui. Pas une impression, une preuve que je peux regarder en face.',reward:380,day:'Jeudi 17 déc.',time:'20:50',
  hints:['Le relevé du compte commun est une mine : regarde où Yanis dépense quand il n’est pas à Rennes, et à qui il envoie de l’argent.','Un virement porte un nom de famille. Cherche-le sur Flux.','Cherche aussi « Marchand » sur Flux : supprimer un compte n’empêche pas d’en avoir un autre.']},
 {t:'Séminaire à Lyon ?',cl:'Nathan Girard',mails:['c4'],q:'Où est vraiment Chloé ce week-end ?',opts:['En séminaire à Lyon, comme elle l’a dit','À Nice, avec Maxime','Chez sa mère, pour préparer une surprise'],ans:1,proof:['archmax','nice'],need:'Il me faut une trace de l’endroit où elle était vraiment : une photo dont on connaît le lieu, ou un message qu’elle a voulu cacher.',tool:'arch',reward:400,day:'Vendredi 18 déc.',time:'23:30',
  hints:['La photo envoyée par Chloé a été prise quelque part. Méta te dira où.','Une collègue de Chloé parle du séminaire. Cherche @lucie.bureau.','Chloé a supprimé une publication. L’outil Archives peut la retrouver.']},
 {t:'Le capitaine Richard',cl:'Odette Lemaire',mails:['c5'],q:'Que conseilles-tu à Odette ?',opts:['Envoyer l’argent, il a l’air sincère','Ne rien envoyer : c’est une arnaque aux sentiments, porter plainte','Envoyer la moitié pour voir'],ans:1,proof:['vol','port','mireille'],need:'Ma mère ne me croira que si on lui montre que ce « capitaine » n’est pas qui il prétend, ou que sa demande d’argent est impossible.',tool:'loupe',reward:350,day:'Samedi 19 déc.',time:'21:40',
  hints:['Un vrai capitaine a une vraie photo. Passe la sienne à la Loupe.','Regarde aussi ce que dit la capitainerie du port sur les « taxes ».','Sous une publication du « capitaine », une dame de Tours a laissé un commentaire. Écris-lui.']},
 {t:'Silence radio',cl:'Clara Petit',mails:['c6'],q:'Où se trouve Léa ?',opts:['À Chamonix','À Belle-Île-en-Mer','À Marseille','À Lille'],ans:1,proof:['belle','ecume','bateau'],need:'Il me faut quelque chose qui dise où elle est vraiment : le lieu exact d’une photo, ou une inscription quelque part.',tool:'arch',reward:500,day:'Dimanche 20 déc.',time:'22:10',
  hints:['La dernière photo de Léa a été prise quelque part. Utilise Méta.','Léa a supprimé une publication à propos d’une candidature. Utilise Archives.','Le compte @atelier_ecume dit comment arrivent ses résidents. Et @zoe.ill, l’amie de Léa, en sait plus qu’elle ne le dit.']}
];
// Indices : clé -> {c: affaire, t: texte dans le carnet}
const CL={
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
 foot:{c:2,t:'Le vendeur ne peut pas le samedi : « j’ai match ⚽ »'},
 video:{c:5,t:'Richard refuse tout appel vidéo depuis deux mois'},
 secret:{c:5,t:'Richard demande à Odette de n’en parler à personne'},
 mtp:{c:6,t:'Léa est partie de la gare Montparnasse, à 6 h (trains vers l’ouest et la Bretagne)'},
 camille:{c:1,t:'Camille, binôme de Julien à l’atelier : « il prépare un dîner pour vos 10 ans »'},
 deux:{c:2,t:'Dylan : Kevin revend des objets sur un deuxième compte Flux'},
 maman:{c:4,t:'La mère de Chloé : visite du 12 annulée « pour un séminaire »'},
 mireille:{c:5,t:'Mireille a reçu les mêmes mots doux en septembre et a perdu 1 500 €'},
 bateau:{c:6,t:'L’Écume : résidents arrivés le 18 par le bateau de Quiberon'},
 note10:{c:1,t:'Note de Julien : dîner fait maison pour nos 10 ans, « ne rien dire à Sophie »'},
 agenda:{c:1,t:'Agenda de Julien : « A. S. » chaque jeudi de 19 h 30 à 21 h 30'},
 mamie:{c:1,t:'Mamie Jo garde les enfants le 19 au soir. Julien : « Chut »'},
 meta2:{c:1,t:'Photo de risotto prise un jeudi à 21 h 40, rue des Halles'},
 surprise:{c:1,t:'L’atelier : « notre élève du jeudi prépare un dîner surprise »'},
 stock:{c:2,t:'La photo de profil du vendeur vient d’une banque d’images'},
 collec:{c:2,t:'La photo de la console a d’abord été publiée par @kevin.morel'},
 tel1:{c:2,t:'Numéro de l’annonce : 06 12 34 92 92'},
 tel2:{c:2,t:'Le club donne le 06 12 34 92 92 comme numéro de Kevin'},
 lucas:{c:2,t:'Lucas ne vend qu’en boutique, jamais par virement'},
 train:{c:3,t:'Relevé : un aller-retour Rennes > Nantes toutes les deux semaines'},
 jouet:{c:3,t:'Relevé : achat chez JouéClub à Nantes, le samedi 7 nov.'},
 garnier:{c:3,t:'Relevé : virement de Yanis à S. Garnier, « Pour Noé 4 ans 🎂 »'},
 noe:{c:3,t:'Sarah Garnier : « Noé a 4 ans, son papa est en mission à Rennes »'},
 retour:{c:3,t:'Sarah, le 16 déc. : « papa rentre à la maison pour de bon », le jour où Yanis disparaît'},
 compte2:{c:3,t:'@y.marchand44 : « Papa de Noé · Nantes », le même nom que Yanis'},
 filleul:{c:3,t:'Nour a entendu Yanis dire au téléphone « papa arrive bientôt, mon grand »'},
 preavis:{c:3,t:'L’agence : Yanis a donné son préavis le 13 nov., un mois avant de partir'},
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
 cham:{c:6,t:'Léa rêve de Chamonix « quand elle aura le budget »'}
};
// Photos (illustrées) : meta / rev = résultat d'outil, avec indice
const PH={
 cat:{img:'cat',cap:'Photo publiée par @ombre_du_7'},
 cat2:{img:'cat',cap:'Photo publiée par @theo.lamb'},
 hands:{img:'cook',cap:'Pièce jointe : photo trouvée sur la tablette familiale',meta:{t:'Prise le jeudi 10 déc. à 20 h 14\nLieu : 12 rue des Halles, @atelier_saveurs\nAppareil : téléphone de Julien',k:'meta1'}},
 console:{img:'console',cap:'Photo de l’annonce de @retro_deals_92',rev:{t:'Image identique trouvée sur Flux :\n@kevin.morel, publiée le 3 mars : « Ma collec perso, je ne la vendrai jamais ! »',k:'collec'}},
 console2:{img:'console',cap:'Photo publiée par @kevin.morel le 3 mars'},
 seller:{img:'consoles',cap:'Photo de profil de @retro_deals_92',rev:{t:'Image trouvée sur une banque d’images libre de droits : « Étagère de consoles, musée du jeu vidéo ». Ce n’est pas une photo du vendeur.',k:'stock'}},
 terrace:{img:'nice',cap:'Pièce jointe : « Vue de mon hôtel à Lyon »',meta:{t:'Prise le samedi 12 déc. à 19 h 02\nLieu : Promenade des Anglais, Nice\nAppareil : téléphone de Chloé',k:'nice'}},
 terrace2:{img:'nice',cap:'Photo publiée par @max.riviera'},
 captain:{img:'wheel',cap:'Photo de profil de @cpt.richard',rev:{t:'Image identique trouvée sur le site d’un musée maritime, publiée en 2016 : « Barre à roue d’un ancien paquebot ». Aucune trace d’un capitaine Richard nulle part.',k:'vol'}},
 light:{img:'palais',cap:'Dernière photo publiée par @lea.ptt',meta:{t:'Prise le vendredi 18 déc. à 16 h 40\nLieu : port de Le Palais, Belle-Île-en-Mer\nAppareil : téléphone de Léa',k:'belle'}},
 lyonp:{img:'lyon',cap:'Photo publiée par @hugo_dlt'},
 mtlp:{img:'mtl',cap:'Photo publiée par @margaux.b'},
 risp:{img:'risotto',cap:'Photo publiée par @atelier_saveurs'},
 gymp:{img:'gym',cap:'Photo publiée par @gym_pulse'},
 pitchp:{img:'pitch',cap:'Photo publiée par @fc_riviere'},
 shopp:{img:'shop',cap:'Photo publiée par @lucas.vint'},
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

 'marc.dms':{c:2,n:'Marc Dumas',col:'#4f63a0',av:'cat2',cv:'consoles',bio:'Collectionneur de vieilles consoles.',posts:[
  ['16 déc.','Toujours rien reçu. Le vendeur m’a bloqué. Méfiez-vous de @retro_deals_92.',{cm:[['pixel_tom','Pareil ! 120 € pour une cartouche jamais reçue.',23],['lucas.vint','Je suis désolé Marc. Passe à la boutique, on en parle.',9]]}],
  ['2 déc.','Enfin trouvé une Game Boy Color chez @retro_deals_92 ! 380 €, virement envoyé.']]},
 'retro_deals_92':{c:2,n:'Retro Deals',col:'#e0a52a',av:'consoles',bio:'Consoles rétro, envoi 48 h. Virement uniquement.',ph:'seller',posts:[
  ['5 déc.','Pas de vente samedi, match avec @fc_riviere !'],
  ['1 déc.','Game Boy Color, état neuf. Contact : [[06 12 34 92 92|tel1]].',{ph:'console',cm:[['marc.dms','Toujours dispo ? Je prends !',0],['retro_deals_92','Dispo. Virement uniquement, envoi 48 h.',0],['pixel_tom','Prix bizarrement bas pour une neuve…',4]]}]]},
 'fc_riviere':{c:2,n:'FC Rivière',col:'#3f8f5a',av:'pitch',cv:'pitch',bio:'Club de foot amateur depuis 1987.',posts:[
  ['6 déc.','Victoire 2-1 ! Arrêt décisif de notre gardien @kevin.morel.',{ph:'pitchp',cm:[['kevin.morel','Les gants magiques 🧤',15]]}],
  ['2 déc.','Pour réserver le minibus du club, appelez Kevin au [[06 12 34 92 92|tel2]].'],
  ['28 nov.','Merci à @lucas.vint pour le don de jeux au club-house.']]},
 'kevin.morel':{c:2,n:'Kevin Morel',col:'#333a45',av:'gloves',cv:'pitch',bio:'Gardien du FC Rivière. Les affaires marchent bien.',posts:[
  ['14 déc.','Nouveau téléphone, nouvelle montre. Décembre est un bon mois.',{cm:[['dylan.fcr','T’as gagné au loto ou quoi ? 😂',8],['kevin.morel','Je fais des affaires 😎',2],['lucas.vint','Des affaires, hein…',1]]}],
  ['3 mars','Ma collec perso, je ne la vendrai jamais !',{ph:'console2'}]]},
 'dylan.fcr':{c:2,n:'Dylan Mercier',col:'#3f8f5a',bio:'Milieu de terrain au FC Rivière ⚽ · mécano',posts:[
  ['6 déc.','2-1 ! Et le goal en mode mur aujourd’hui 🧱',{cm:[['kevin.morel','Normal, je suis payé pour ça 😎',3],['fc_riviere','Bravo les gars !',9]]}],
  ['29 nov.','Quelqu’un vend des crampons taille 43 ? Pas d’arnaque svp 😅']]},
 'lucas.vint':{c:2,n:'Lucas Vintimille',col:'#7a5ac9',av:'shop',cv:'shop',bio:'Boutique de jeux d’occasion depuis 2015.',posts:[
  ['10 déc.','Rappel : [[je ne vends jamais par virement sur Flux, uniquement en boutique|lucas]].',{ph:'shopp'}],
  ['8 déc.','Arnaque en cours avec des consoles rétro sur Flux. Soyez prudents !',{cm:[['marc.dms','Trop tard pour moi…',3]]}]]},

 'lina.hdd':{c:3,n:'Lina Haddad',col:'#c9604f',av:'rennes',cv:'rennes',bio:'Rennes. Orthophoniste. Thé, plantes, et trop de questions.',posts:[
  ['16 déc.','Hier soir, on fêtait nos trois ans. Ce matin, il est parti. Plus de compte, plus de téléphone. Ses affaires ont disparu pendant que j’étais au travail.',{ph:'emptyp',cm:[['nour.bk','J’arrive ce soir. Je t’aime fort.',14],['gwen_35','C’est pas possible… il a peut-être des problèmes ? 🙏',2],['lina.hdd','Des problèmes, on en parle à la personne avec qui on vit depuis trois ans.',9]]}],
  ['15 déc.','Trois ans avec toi ❤️',{cm:[['yanis.mrc','Merci pour tout, Lina.',1],['nour.bk','Les plus beaux 🥹',6]]}],
  ['2 sept.','Premier appart à deux, rue Saint-Michel. On ne repart plus 🏠',{ph:'rennesp',cm:[['yanis.mrc','Chez nous ❤️',3]]}]]},
 'yanis.mrc':{c:3,n:'Yanis Marchand',col:'#8a8a92',del:1,bio:'',posts:[]},
 'nour.bk':{c:3,n:'Nour Benkacem',col:'#7a5ac9',bio:'Meilleure amie de @lina.hdd depuis la 6e.',posts:[['17 déc.','Trois ans qu’on dînait avec lui tous les dimanches. Et on ne savait rien de lui en fait.',{cm:[['lina.hdd','❤️',0]]}]]},
 'immo_rennes':{c:3,n:'Rennes Centre Immobilier',col:'#23434c',bio:'Agence de location · Rennes centre.',posts:[['1 déc.','Appartement T2 rue Saint-Michel bientôt disponible. Visites à partir du 20 décembre.',{cm:[['lina.hdd','Pardon ??? C’est NOTRE appartement.',2]]}]]},
 'sarah.grn':{c:3,n:'Sarah Garnier',col:'#3f8f5a',av:'cake',cv:'nantes',bio:'Nantes 💙 Maman de Noé. Infirmière de nuit.',posts:[
  ['16 déc.','[[Ça y est ! Sa longue mission à Rennes est finie : papa rentre à la maison pour de bon 🏡|retour]]',{ph:'nantesp',cm:[['y.marchand44','Enfin chez nous. Pour de bon.',11],['manon.nts','Enfin réunis !! Noé doit être fou de joie 🥹',7]]}],
  ['12 nov.','[[Noé a 4 ans 🎂 Son papa a réussi à se libérer de sa mission à Rennes pour souffler les bougies avec nous.|noe]]',{ph:'cakep',cm:[['y.marchand44','Mes deux amours ❤️',19],['manon.nts','Joyeux anniversaire mon grand !',4]]}],
  ['3 oct.','Encore un week-end sans lui. Vivement que cette mission à Rennes se termine 😔',{cm:[['y.marchand44','Bientôt, promis ❤️',2]]}]]},
 'y.marchand44':{c:3,n:'Y. Marchand',col:'#4f63a0',av:'nantes',bio:'[[Papa de Noé 💙 · Nantes · Membre depuis 2019|compte2]]',posts:[['17 déc.','Enfin chez moi.',{cm:[['sarah.grn','❤️',0]]}]]},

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
const PHC=[["board", "Tableau noir avec maths à Thiès - 01", "GastelEtzwane", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Tableau_noir_avec_maths_%C3%A0_Thi%C3%A8s_-_01.jpg"], ["books", "Old books on a shelf (Unsplash)", "Roman Kraft", "CC0 (Unsplash)", "https://commons.wikimedia.org/wiki/File:Old_books_on_a_shelf_%28Unsplash%29.jpg"], ["cat", "Cat napping by the window (Unsplash)", "Yanko Peyankov", "CC0 (Unsplash)", "https://commons.wikimedia.org/wiki/File:Cat_napping_by_the_window_%28Unsplash%29.jpg"], ["cat2", "Cat August 2010-3", "Alvesgaspar", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Cat_August_2010-3.jpg"], ["cham", "Mont Blanc depuis Chamonix", "Aiguille", "CC0", "https://commons.wikimedia.org/wiki/File:Mont_Blanc_depuis_Chamonix.JPG"], ["cliffs", "Falaises Etretat", "Dooblem", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Falaises_Etretat.jpg"], ["console", "Game-Boy-Color-Yellow", "Evan-Amos", "Domaine public", "https://commons.wikimedia.org/wiki/File:Game-Boy-Color-Yellow.jpg"], ["consoles", "Consoles-computerspielemuseum", "Hanno Böck", "CC0", "https://commons.wikimedia.org/wiki/File:Consoles-computerspielemuseum.jpg"], ["cook", "Woman prepares vegetables in kitchen with cutting board and knife during meal preparation", "Shixart1985", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Woman_prepares_vegetables_in_kitchen_with_cutting_board_and_knife_during_meal_preparation.jpg"], ["flowers", "Tulip-bouquet-vienna (Unsplash)", "Gábor Juhász", "CC0 (Unsplash)", "https://commons.wikimedia.org/wiki/File:Tulip-bouquet-vienna_%28Unsplash%29.jpg"], ["gloves", "Football goalkeeper gloves Select 34", "Santeri Viinamäki", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Football_goalkeeper_gloves_Select_34.jpg"], ["gym", "Pair of 8kg dumbbells (Unsplash)", "Cyril Saulnier", "CC0 (Unsplash)", "https://commons.wikimedia.org/wiki/File:Pair_of_8kg_dumbbells_%28Unsplash%29.jpg"], ["hosp", "Corridor in Arrowe Park Hospital", "Rodhullandemu", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Corridor_in_Arrowe_Park_Hospital.jpg"], ["knit", "Knitting needles", "Danielle Keller", "Domaine public", "https://commons.wikimedia.org/wiki/File:Knitting_needles.jpg"], ["laptop", "Laptop on a desk (Unsplash)", "Aleksi Tappura", "CC0 (Unsplash)", "https://commons.wikimedia.org/wiki/File:Laptop_on_a_desk_%28Unsplash%29.jpg"], ["lens", "Long-lens camera in close-up (Unsplash)", "Matthew Hamilton", "CC0 (Unsplash)", "https://commons.wikimedia.org/wiki/File:Long-lens_camera_in_close-up_%28Unsplash%29.jpg"], ["lyon", "Lyon basilique de fourvière", "Imbolcus", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Lyon_basilique_de_fourvi%C3%A8re.jpg"], ["mtl", "Montreal Winter Snowing", "Wiki-asd-97", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Montreal_Winter_Snowing.jpg"], ["nice", "Promenade des Anglais (22261311858)", "piet theisohn", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Promenade_des_Anglais_%2822261311858%29.jpg"], ["nice2", "Nice Sunset2", "miketnorton", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Nice_Sunset2.jpg"], ["office", "Laptop on a neat desk (Unsplash)", "Norbert Levajsics", "CC0 (Unsplash)", "https://commons.wikimedia.org/wiki/File:Laptop_on_a_neat_desk_%28Unsplash%29.jpg"], ["palais", "Feux du Palais", "Patrice78500", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Feux_du_Palais.jpg"], ["palais2", "Belle-ile Le Palais entree du port et sa citadelle", "Remi Jouan", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Belle-ile_Le_Palais_entree_du_port_et_sa_citadelle.JPG"], ["pitch", "Football pitch", "LensEye Media", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Football_pitch.jpg"], ["risotto", "Risotto alla Milanese", "Number55", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Risotto_alla_Milanese.JPG"], ["shop", "Used Consoles in Retro Game Camp Dungeon", "Ominae", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Used_Consoles_in_Retro_Game_Camp_Dungeon.jpg"], ["sketch", "Pencil shavings on a notebook (Unsplash)", "Angelina Litvin", "CC0 (Unsplash)", "https://commons.wikimedia.org/wiki/File:Pencil_shavings_on_a_notebook_%28Unsplash%29.jpg"], ["toys", "Wooden toys (cropped)", "Pratheepps", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Wooden_toys_%28cropped%29.JPG"], ["wheel", "Ship's Wheel (28095240538)", "daryl_mitchell", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Ship%27s_Wheel_%2828095240538%29.jpg"], ["cake", "Happy birthday candles (Unsplash)", "Stephanie McCabe", "CC0 (Unsplash)", "https://commons.wikimedia.org/wiki/File:Happy_birthday_candles_%28Unsplash%29.jpg"], ["empty", "Empty apartment room with extension cord", "aismallard", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Empty_apartment_room_with_extension_cord.jpg"], ["nantes", "Château des ducs de Bretagne Nantes 01", "jean-louis Zimmermann", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_des_ducs_de_Bretagne_Nantes_01.jpg"], ["rennes", "La Place des Lices - Rennes - 03", "Erwan Corre", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:La_Place_des_Lices_-_Rennes_-_03.jpg"]];
const M={
 w0:{f:'Nadia Ferhat',a:'nadia@pistes.fr',s:'Ta méthode, petit rappel',d:'14 déc.',b:`Salut Alex,

Je t’envoie ta première cliente, son mail est juste au-dessus. Rappel de la méthode :

1. Lis la demande du client. Clique sur chaque @pseudo : le profil s’ouvre dans le navigateur, sur Flux.
2. Fouille chaque profil : publications, photos, médias, et les commentaires en dessous. Les gens y racontent plus qu’ils ne croient.
   Tu peux aussi écrire en message privé aux témoins (bouton « Message » sur leur profil). Toujours poli, toujours honnête : tu dis qui tu es, tu ne te fais jamais passer pour quelqu’un d’autre.
3. Quand un passage est surligné en jaune, clique dessus : il est noté dans ton Carnet. Ce sont tes indices.
4. Compare les indices. Pour Inès : qui a un lien avec ce compte anonyme ? Cherche un détail que @ombre_du_7 raconte sur lui-même, et retrouve-le chez quelqu’un d’autre.
5. Réponds au client avec le bouton « Répondre » de son mail (le rapport est en bas du mail) : choisis ta conclusion, puis LA preuve qui la démontre (un indice de ton Carnet).
6. Avec l’argent gagné, achète de nouveaux outils dans la Boutique. Certaines affaires en auront besoin.

Et la règle d’or : on ne s’introduit jamais dans le téléphone ou le compte de quelqu’un. On travaille avec ce qui est public, ou ce que le client nous confie sur ses propres appareils.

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
 c2:{c:2,f:'Marc Dumas',a:'marc.dumas@pigeonmail.fr',s:'Arnaqué de 380 €',d:'16 déc.',b:`Bonjour,

J’ai payé 380 € par virement une console rétro au vendeur @retro_deals_92 sur Flux. Rien reçu, et il m’a bloqué.

J’ai porté plainte et l’enquêteur me demande toute piste sur son identité. Le compte a l’air d’être celui de quelqu’un du coin.

Je vous ai transféré ma conversation privée avec le vendeur, vous la trouverez dans la messagerie de Flux.

Merci d’avance,
Marc (@marc.dms)`},
 c3:{c:3,f:'Lina Haddad',a:'lina.haddad@pigeonmail.fr',s:'Il a disparu le lendemain de nos 3 ans',d:'17 déc.',b:`Bonsoir,

Mardi, on fêtait nos trois ans avec Yanis (@yanis.mrc). Mercredi matin, il est parti au travail comme d’habitude. Le soir, la moitié de l’appartement était vide. Son compte Flux est supprimé, son numéro ne répond plus.

Trois ans. Je ne connais même pas sa mère : il allait la voir « à Nantes, un week-end sur deux, parce qu’elle est malade ».

J’ai pensé me connecter à sa banque en ligne avec un ancien code qu’il m’avait donné. Ma sœur m’a dit que c’était illégal, alors je ne l’ai pas fait. Je vous envoie seulement le relevé de notre compte commun, qui est aussi à mon nom.

Je vous ai aussi transféré nos derniers messages (messagerie de Flux). Mon profil : @lina.hdd.

Je veux juste comprendre.

Lina`,doc:'releve'},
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
 ok0:{f:'Inès Moreau',a:'ines.moreau@pigeonmail.fr',s:'Merci infiniment',d:'15 déc.',b:`Le voisin d’en face… J’ai transmis vos éléments à la police. Le compte @ombre_du_7 a été supprimé dans l’heure.

Je vais enfin pouvoir ouvrir mes rideaux. Votre paiement est parti.

Inès`},
 ok1:{f:'Sophie Roche',a:'sophie.roche@velomail.fr',s:'Je me sens bête (et heureuse)',d:'16 déc.',b:`Des cours de cuisine ! Pour nos 10 ans !

Je ne dirai rien, je ferai la surprise. Merci d’avoir cherché la vérité plutôt que de confirmer mes peurs.

Sophie`},
 ok2:{f:'Marc Dumas',a:'marc.dumas@pigeonmail.fr',s:'Il a été identifié',d:'17 déc.',b:`L’enquêteur a recoupé le numéro et la photo : c’est bien Kevin Morel. Huit autres victimes ont été retrouvées.

Merci, vraiment.

Marc`},
 ok3:{f:'Lina Haddad',a:'lina.haddad@pigeonmail.fr',s:'Re : Il a disparu le lendemain de nos 3 ans',d:'18 déc.',b:`J’ai lu votre rapport trois fois.

Puis j’ai écrit à Sarah. Elle ne savait rien. Pour elle, Yanis était « en mission à Rennes » depuis trois ans, et rentrait un week-end sur deux.

On a parlé deux heures au téléphone. Deux femmes, le même homme, la même histoire de « mère malade ». Elle l’a mis dehors ce soir.

Je ne sais pas encore ce que je ressens. Mais au moins, je sais. Merci.

Lina`},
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
const fresh=()=>({v:1,look:null,started:false,scene:'apt',case:0,arrived:-1,notify:false,inbox:[],read:[],clues:[],rev:[],tools:[],money:0,xp:0,rep:3,hints:{},dyn:{},seen:[],dm:{},dmSeen:[],ended:false,sel:null});
let S=fresh();
const track=n=>{try{window.goatcounter?.count?.({path:'evt-'+n,title:n,event:true})}catch(e){}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const lvl=()=>1+Math.floor(S.xp/100);
const euro=n=>n.toLocaleString('fr-FR')+' €';
const toast=t=>{const d=document.createElement('div');d.textContent=t;$('#toast').append(d);setTimeout(()=>d.remove(),3200)};
const has=k=>S.clues.includes(k);
const msg=id=>M[id]||S.dyn[id];
const nm=()=>(S.look&&S.look.name)||'Alex';

/* ================= TEXTE ENRICHI ================= */
function rich(t){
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
      return own?`<button class="tbtn" data-run="${tool}" data-ph="${id}">${lab}</button>`:`<button class="tbtn lock" data-shop="1">Outil requis : ${TOOLS[tool].n} (Boutique)</button>`;
    }).join('')+'</div>';
    for(const [tool] of tl)if(S.rev.includes(id+':'+tool)){const r=tool==='meta'?p.meta:p.rev;h+=`<div class="res">${rich(r.t)}</div>`}
  }
  return h+'</div>';
}

/* ================= INDICES ================= */
function addClue(k){
  if(has(k)){toast('Déjà noté dans le carnet');return}
  S.clues.push(k);save();toast('Noté : '+CL[k].t);
  document.querySelectorAll(`.clue[data-k="${k}"]`).forEach(b=>b.classList.add('got'));
  refresh('carnet');
}
function runTool(tool,id){
  S.rev.push(id+':'+tool);const r=tool==='meta'?PH[id].meta:PH[id].rev;
  if(!has(r.k))S.clues.push(r.k);
  save();toast(TOOLS[tool].n+' : résultat ajouté au carnet');refreshAll();
}

/* ================= SON ================= */
const AU={ctx:null,on:true,bus:null,
  start(){if(this.ctx)return;try{const C=window.AudioContext||window.webkitAudioContext;this.ctx=new C()}catch(e){return}const c=this.ctx;this.bus=c.createGain();this.bus.gain.value=this.on?1:0;this.bus.connect(c.destination);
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
  toggle(){this.on=!this.on;if(this.bus)this.bus.gain.value=this.on?1:0;return this.on},
  step(){const c=this.ctx;if(!c||!this.on)return;const s=c.createBufferSource();s.buffer=this.noise;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=700;const g=c.createGain();const t=c.currentTime;g.gain.setValueAtTime(.35,t);g.gain.exponentialRampToValueAtTime(.001,t+.12);s.connect(f);f.connect(g);g.connect(this.bus);s.start(t,Math.random()*2,.15)},
  chime(){const c=this.ctx;if(!c||!this.on)return;[880,1318].forEach((fr,i)=>{const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+i*.14;o.type='sine';o.frequency.value=fr;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.12,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.9);o.connect(g);g.connect(this.bus);o.start(t);o.stop(t+1)})},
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
  const c=CASES[Math.min(Math.max(S.arrived,0),6)];
  $('#hDay').textContent=c.day+' · '+c.time;$('#clock').textContent=c.time;$('#bigT').textContent=c.time;$('#bigD').textContent=c.day;$('#clockD').textContent=c.day.split(' ').slice(1).join(' ');
  $('#hLv').textContent=lvl();$('#hMoney').textContent=euro(S.money);$('#hRep').textContent=S.rep+'/5';$('#hCases').textContent=S.case+'/'+CASES.length;
  const [h,m]=c.time.split(':').map(Number);R().setTime(h,m);R().setEquip(S.tools);
}
async function goPC(){
  if(busy||S.scene==='pc')return;busy=true;$('#say').hidden=true;R().setNotify(false);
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
    say('Sept affaires, sept clients soulagés. Pas mal, pour une seule personne et un vieux canapé.',[['Voir le bilan',ending],['Retourner au PC',goPC]]);
    if(!S.ended)ending();return;
  }
  if(S.arrived<S.case){
    if(arriving)return;arriving=true;
    if(S.case===0){say('Encore une soirée de pluie… Personne n’a besoin d’un enquêteur ce soir ?');await wait(3200)}
    else{say('Affaire classée. Je l’ai bien mérité, ce canapé.');await wait(2000);await timeskip(CASES[S.case].day)}
    S.arrived=S.case;S.inbox.unshift(...CASES[S.case].mails);S.notify=true;save();arriving=false;hud();AU.chime();
  }
  if(S.notify){R().setScreen('mail');R().setNotify(true);say('Ding ! L’écran du PC vient de s’allumer. Un nouveau mail, un client sans doute.',[['Aller au PC',goPC]]);return}
  R().setScreen('off');R().setNotify(false);
  say(`L’affaire de ${CASES[S.case].cl} n’est pas finie. On y retourne ?`,[['Aller au PC',goPC]]);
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
 bin:'<path d="M7 7h10l-1 13H8z" fill="#e8eef5"/><path d="M5 7h14M10 4h4" stroke="#e8eef5" stroke-width="2"/>'
};
const APPS={
 mail:{n:'Mail',w:'Courrier',col:'#0f6cbd',r:rMail},
 flux:{n:'Navigateur',w:'Navigateur',col:'#5b3fd1',r:rFlux},
 carnet:{n:'Carnet',w:'Carnet d’enquête',col:'#e0a52a',r:rCarnet},
 shop:{n:'Boutique',w:'Boutique d’outils',col:'#1f7a8c',r:rShop},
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
function refreshAll(){for(const k in open)refresh(k);rLb();icons();hud()}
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
  <div class="body">${rich(m.b.replaceAll('Alex',nm()))}</div>
  ${m.ph?`<div class="att">${SV.img}<div><b>IMG_${2000+num(m.ph)%8000}.jpg</b><small>${(1+num(m.ph)%30/10).toFixed(1).replace('.',',')} Mo · pièce jointe</small></div></div>${photo(m.ph)}`:''}${m.doc==='releve'?`<div class="att">${SV.clip}<div><b>Releve_compte_joint_novembre.pdf</b><small>184 Ko · pièce jointe</small></div></div>${releve()}`:''}
  ${m.c!=null?report(m.c):''}</div>`;
}
function report(k){
  const c=CASES[k];
  if(S.case>k)return `<div class="done">${SV.ok}Rapport envoyé. Affaire classée.</div>`;
  const pr=S.clues.filter(x=>CL[x].c===k),to=M[c.mails[0]];
  return `<form class="rep" data-c="${k}" id="repF"><div class="rh"><span>À : <b>${esc(c.cl)}</b> &lt;${esc(to.a)}&gt;</span><span>Objet : <b>Re : ${esc(to.s)}</b></span></div><div class="rbd"><h3>Ton rapport</h3>
   <label for="rA">${inner(c.q)}</label><select id="rA"><option value="">Choisir…</option>${c.opts.map((o,i)=>`<option value="${i}">${esc(o)}</option>`).join('')}</select>
   ${c.proof?`<label for="rP">Preuve principale <small>(l’indice du Carnet qui démontre ta conclusion)</small></label><select id="rP"><option value="">${pr.length?'Choisir un indice du carnet…':'Aucun indice noté pour l’instant'}</option>${pr.map(x=>`<option value="${x}">${esc(CL[x].t)}</option>`).join('')}</select>`:''}
   <button class="pbtn">${SV.send}Envoyer le rapport</button>
   <div class="note">Prime : ${euro(prize(k))}${(S.hints[k]||0)?' (réduite par les indices)':''}</div></div></form>`;
}
const prize=k=>Math.round(CASES[k].reward*(1-.1*(S.hints[k]||0)));
function submit(f){
  const k=+f.dataset.c,c=CASES[k],a=f.querySelector('#rA').value,p=f.querySelector('#rP')?.value;
  if(a===''){toast('Choisis une réponse');return}
  if(c.proof&&!p){toast('Choisis une preuve dans ton carnet');return}
  const right=+a===c.ans,proved=!c.proof||c.proof.includes(p);
  if(right&&proved){
    const gain=prize(k);S.money+=gain;S.xp+=100;S.rep=Math.min(5,S.rep+(c.rep||1));S.case=k+1;
    S.inbox.unshift('ok'+k);S.sel='ok'+k;mailRd=true;mf='in';
    track('affaire-'+(k+1)+'-resolue');if(S.case>=CASES.length)track('jeu-termine');save();toast(`Affaire résolue ! +${euro(gain)}, +100 XP`);
    if(Object.values(TOOLS).some(t=>t.lvl===lvl()))toast('Niveau '+lvl()+' atteint ! Nouveaux outils en boutique.');
    setTimeout(()=>toast(S.case<CASES.length?'Affaire classée. Lève-toi pour souffler un peu.':'Dernière affaire résolue ! Lève-toi.'),900);
  }else{
    const id='r'+k+'_'+Date.now();
    let t;
    if(right)t={f:c.cl,a:M[c.mails[0]].a,s:'Re : il me faut une preuve',b:`Je crois que vous avez raison sur la personne. Mais la preuve que vous m’envoyez ne suffit pas, je ne peux rien faire avec.

${c.need}

Merci de me renvoyer votre rapport avec cette preuve.

— — —
Note de Nadia (en copie) : ta conclusion est bonne, c’est la preuve qui coince. Une preuve, c’est un passage surligné en jaune que tu as cliqué : il est rangé dans ton Carnet. Retourne sur Flux, trouve le passage qui répond à ce que demande ${c.cl.split(' ')[0]}, clique dessus, puis renvoie le rapport juste en dessous de ce mail en choisissant ce passage dans « Preuve principale ». Les commentaires sous les publications cachent parfois des choses.`};
    else{S.rep=Math.max(0,S.rep-1);t={f:c.cl,a:M[c.mails[0]].a,s:'Re : '+BAD[k%2],b:`Merci pour votre rapport, mais je ne suis pas sûr(e) que ce soit ça. Certains détails ne collent pas.

Pouvez-vous revérifier ? (Réputation −1)`}}
    t.d=c.day.split(' ').slice(1).join(' ');t.c=k;S.dyn[id]=t;S.inbox.unshift(id);S.sel=id;mailRd=true;mf='in';save();toTop('mail');toast('Le client a répondu');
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
  const q=fq.trim().toLowerCase().replace(/^@/,'');
  const url=fp==='__dm'?'<span>flux.social<em>/messages</em></span>':fp?.startsWith('__dm:')?`<span>flux.social<em>/messages/t/${esc(DMS[fp.slice(5)].w)}</em></span>`:fp==='__credits'?'<span>flux.social<em>/a-propos/credits-photos</em></span>':fp&&P[fp]?`<span>flux.social<em>/@${esc(fp)}</em></span>`:q?`<span>flux.social<em>/recherche?q=${esc(encodeURIComponent(q))}</em></span>`:'<span>flux.social</span>';
  const tt=fp?.startsWith('__dm')?`Messages${dmUnread()?' ('+dmUnread()+')':''} · Flux`:fp==='__credits'?'Crédits photos · Flux':fp&&P[fp]?`${esc(P[fp].n)} (@${esc(fp)}) · Flux`:'Flux · Accueil';
  let h=`<div class="brw"><div class="btabs"><div class="btab"><span class="fav">f</span><span>${tt}</span><i>✕</i></div><div class="btab ghost">+</div></div>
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
      if(!S.tools.includes('arch'))h+=`<button class="tbtn lock farch" data-shop="1">Publications supprimées ? Outil requis : Archives (Boutique)</button>`;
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
function profile(h){if(fp!==h)fNav(h);fq='';if(!S.seen.includes(h))S.seen.unshift(h);save();openApp('flux')}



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

 marc:{c:2,w:'retro_deals_92',o:'marc.dms',sh:'Marc Dumas',st:'',blk:1,m:[
  ['d','Mer. 2 déc., 10:14'],['a','Bonjour, la Game Boy Color est toujours dispo ?'],['b','Bjr oui dispo'],['b','etat neuf jamais servi'],['a','Super ! Je peux venir la chercher en main propre ? J’habite pas loin'],
  ['b','[[dsl pas possible en semaine je taff, et le samedi jai match ⚽|foot]]'],['b','virement et j’envoie en 48h c plus simple'],
  ['a','Ok. Vous pouvez m’envoyer une autre photo, avec un papier où il y a mon prénom à côté ?'],['b','jsuis pas chez moi la'],['b','t’inquiete tout est clean 👍'],
  ['a','D’accord. Virement envoyé (380 €).'],['b','bien recu 👍 envoi demain'],
  ['d','Lun. 7 déc., 18:32'],['a','Bonjour, toujours rien reçu. Vous avez un numéro de suivi ?'],['a','Allô ?'],
  ['d','Mer. 9 déc., 09:03'],['a','Je vais porter plainte.'],['s','Vous ne pouvez plus répondre à cette conversation.']]},
 lucas:{c:2,w:'lucas.vint',st:'En ligne',q:[
  ['Bonjour Lucas, vous connaissez le compte @retro_deals_92 ?',['Malheureusement oui 😤','Trois personnes sont venues à la boutique se plaindre ce mois-ci. Les gens croient que c’est moi parce que je vends des consoles aussi.','Ça me pourrit ma réputation.']],
  ['Vous avez une idée de qui c’est ?',['Aucune preuve, et je ne veux accuser personne.','Mais je donne des vieux jeux au club-house du FC Rivière. Y a un gars là-bas qui me demande toujours la cote des consoles « neuves en boîte »…','Regardez qui joue le samedi, peut-être 😉']]]},

 dylan:{c:2,w:'dylan.fcr',st:'Actif il y a 12 min',q:[
  ['Bonjour Dylan, vous jouez au FC Rivière avec Kevin Morel ?',['Ouais c’est notre gardien. Pourquoi ? Il a fait une connerie ? 😅']],
  ['Est-ce qu’il vend des choses sur Flux ?',['Kevin ? Il vend tout et n’importe quoi 😂','[[Il a un deuxième compte pour ça je crois, il nous a jamais dit le nom|deux]]','Il est toujours au club le samedi, impossible de le rater. Bon après je veux pas d’embrouilles hein.']]]},
 lina:{c:3,w:'yanis.mrc',o:'lina.hdd',sh:'Lina Haddad',st:'',blk:1,m:[
  ['d','Ven. 4 déc., 18:02'],['b','Je pars chez ma mère ce week-end, elle va pas bien 😔'],['a','Encore ? Ça fait deux week-ends sur quatre…'],['a','Je peux venir avec toi cette fois ? J’aimerais tellement la rencontrer'],['b','Non, elle est pas prête à rencontrer quelqu’un. Bientôt, promis ❤️'],
  ['d','Mar. 15 déc., 12:30'],['a','3 ans aujourd’hui ❤️❤️❤️'],['b','3 ans… merci pour tout Lina.'],['a','« Merci pour tout » ? On dirait un adieu 😂'],['b','Haha non. Ce soir 20 h, resto ❤️',{r:'❤️'}],
  ['d','Mer. 16 déc., 18:47'],['a','Yanis ?? Où sont tes affaires ?'],['a','L’appart est à moitié vide'],['a','Réponds-moi stp'],['s','Ce compte n’existe plus.']]},
 nour:{c:3,w:'nour.bk',st:'Actif il y a 5 min',q:[
  ['Bonjour Nour, je travaille pour Lina. Vous connaissiez bien Yanis ?',['Trois ans que je le voyais toutes les semaines…','Et en fait je le connaissais pas du tout, apparemment 😶','Il était adorable avec Lina. Sauf qu’il disparaissait un week-end sur deux, « chez sa mère à Nantes ».']],
  ['Vous avez déjà rencontré sa mère ?',['Jamais. Personne. Lina non plus.','[[Une fois, je l’ai entendu au téléphone dire « papa arrive bientôt, mon grand ». Il m’a dit que c’était son filleul.|filleul]]','Sur le coup j’ai trouvé ça mignon. Maintenant ça me glace.']]]},
 immo:{c:3,w:'immo_rennes',st:'Répond en général en 1 jour',q:[
  ['Bonjour, je travaille pour Mme Haddad, cotitulaire du bail rue Saint-Michel. M. Marchand a-t-il donné son congé ?',['Bonjour. Nous ne communiquons pas d’informations personnelles sur nos locataires, ni de nouvelle adresse.','Nous pouvons en revanche confirmer à la cotitulaire du bail que [[le préavis de M. Marchand a été envoyé le 13 novembre|preavis]].','Mme Haddad peut nous appeler pour la suite, le bail reste valable pour elle.']]]},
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
    <p><b>Question :</b> ${inner(c.q)}${c.tool&&!S.tools.includes(c.tool)?`<br><span class="hint">Outil utile : ${TOOLS[c.tool].n} (Boutique)</span>`:''}</p>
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

/* ================= ÉVÉNEMENTS ================= */
document.addEventListener('click',e=>{
  const t=e.target;let x;
  if((x=t.closest('.clue')))return addClue(x.dataset.k);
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
  if((x=t.closest('[data-shop]')))return openApp('shop');
  if((x=t.closest('[data-buy]'))){const k=x.dataset.buy,tl=TOOLS[k];if(S.money<tl.price||lvl()<tl.lvl)return;S.money-=tl.price;S.tools.push(k);save();toast(tl.n+' installé !');return refreshAll()}
  if((x=t.closest('[data-hint]'))){const k=+x.dataset.hint;S.hints[k]=(S.hints[k]||0)+1;save();refreshAll();return}
  if((x=t.closest('[data-go]')))return goPC();
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.closest('.men'))profile(e.target.dataset.h)});
document.addEventListener('submit',e=>{const f=e.target.closest('.rep');if(f){e.preventDefault();submit(f)}});
$('#leave').onclick=leavePC;
$('#bStart').onclick=()=>{AU.start();track(S.started?'partie-reprise':'partie-lancee');$('#title').hidden=true;S.started=true;save();if(!S.look)return openCreator();if(S.scene==='pc')showPC(false);else aptIdle()};
$('#bLook').onclick=()=>{AU.start();S.started=true;R().pause?.(false);if(S.scene==='pc'){S.scene='apt';save();init()}openCreator()};
$('#bNew').onclick=()=>{AU.start();track('nouvelle-partie');try{localStorage.removeItem(KEY)}catch(e){}S=fresh();S.started=true;save();$('#title').hidden=true;init();openCreator()};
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
  else{try{const j=JSON.parse(localStorage.getItem(KEY)||'null');if(j&&j.v){S=Object.assign(fresh(),j);S.clues=S.clues.filter(k=>CL[k]);S.seen=S.seen.filter(h=>P[h]);S.dmSeen=S.dmSeen.filter(k=>DMS[k])}}catch(e){}}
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
