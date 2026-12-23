/* ═══════════════════════════════════════════════════════════════════
   🫁 LA PRÉSENCE — les cinq leviers, et la pièce qui les relie.

   Écrit le 2026-12-13 à la demande de Thomas, après l'échange sur
   « la présence, le charisme » et sur l'angoisse olfactive en espace
   clos. Le module tient les deux ensemble PARCE QUE C'EST UN SEUL
   CHANTIER : surveiller ce qu'on dégage et être présent à l'autre sont
   les deux sens du même curseur d'attention. On ne peut pas faire les
   deux : la bande passante est unique.

   Quatre listes, aucun état ici (il vit dans S.pres, donc dans la clé
   pointage_v1, donc dans LE COFFRE).

   ① PRES_LEVIERS — les cinq gestes. Chacun porte son MÉCANISME, pas
     seulement sa consigne : savoir pourquoi la pause marche est ce qui
     permet de la tenir quand le silence devient inconfortable.
     Chaque levier porte aussi son `travers` — le sien, nommé.
   ② PRES_FOND — les textes longs. C'est le « ce qui se passe ».
   ③ PRES_PALIERS — l'échelle d'exposition, du métro au tournoi.
   ④ PRES_SECU — les comportements de sécurité à nommer puis lâcher.

   ⚠️ DEUX RÈGLES DE CONCEPTION, à ne pas défaire plus tard :
   — AUCUN point, aucun XP, aucun grade sur ce module. Noter une
     exposition rapporterait un score, et un score transformerait la
     présence en performance : exactement l'armure qu'on démonte ici.
   — La réussite d'une exposition, c'est D'ÊTRE RESTÉ. Jamais que
     l'anxiété ait baissé. Si on inverse ça, l'app devient un dixième
     comportement de vérification.
   ═══════════════════════════════════════════════════════════════════ */

window.PRES_LEVIERS = [
  {
    id:"pause", n:"La pause d'une seconde", court:"pause", e:"⏸",
    geste:"Avant ta phrase importante, tu te tais une seconde pleine. Une vraie, pas un souffle.",
    exemple:"« Sur la valorisation… » — silence d'une seconde — « …je ne crois pas au comparable retenu. » La salle a écouté la deuxième moitié parce que la première l'a mise en attente.",
    mecanisme:"Le silence est le signal de statut le moins cher qui existe, et le plus lisible. Raison : seul quelqu'un qui ne craint pas d'être coupé peut se taire au milieu d'une phrase. Se taire, c'est donc dire « je ne me dépêche pas, j'ai ma place ici » sans le dire. L'inverse est vrai aussi : les « du coup », « en fait », « voilà » ne remplissent pas du vide, ils remplissent une seconde de silence que l'anxiété rend insupportable. Tu ne les supprimeras pas en les surveillant. Tu les supprimeras en apprenant à supporter le silence qu'ils bouchent.",
    travers:"Tu enchaînes pour ne pas laisser de prise. C'est la version orale de « ne jamais perdre les commandes ».",
    preuve:"Une seule pause volontaire dans la journée suffit à cocher. On ne compte pas les pauses, on compte les jours où tu en as fait une exprès."
  },
  {
    id:"descendre", n:"Finir les phrases en descendant", court:"descendre", e:"⬇",
    geste:"La dernière syllabe de ta phrase descend. Tu finis plus bas que tu n'as commencé.",
    exemple:"« Je pense qu'on surpaye. » en descendant = une position. La même phrase en montant = une question posée à la salle, à laquelle quelqu'un va répondre non.",
    mecanisme:"Une intonation montante en fin de phrase est, dans toutes les langues ou presque, la marque de l'interrogation. Quand tu affirmes en montant, ton corps pose une question que tes mots n'ont pas posée : « c'est bon ? vous validez ? ». L'auditeur entend l'intonation avant d'entendre le contenu, et il entend que tu demandes la permission. Ce n'est pas un défaut de voix, c'est une demande de validation — la même que ton « j'essaie de plus m'assumer :)? je ne sais pas ». Même geste, autre canal.",
    travers:"Tu montes quand tu avances quelque chose dont tu n'es pas certain d'avoir le droit de parler. Donc surtout en finance, devant plus âgé que toi.",
    preuve:"Tu t'enregistres deux minutes et tu écoutes seulement les fins de phrase. Tu sauras en dix secondes."
  },
  {
    id:"rien", n:"Ne rien ajouter après avoir répondu", court:"ne rien ajouter", e:"⏹",
    geste:"Tu réponds. Tu t'arrêtes. Tu ne nuances pas, tu ne précises pas, tu n'atténues pas.",
    exemple:"« Combien tu demandes de l'heure ? — Quarante euros. » Point. La version qui s'annule : « Quarante euros… enfin après ça dépend, si c'est loin je peux voir, c'est négociable hein. » Les trois quarts des gens disent la deuxième.",
    mecanisme:"La phrase de trop ne s'ajoute pas à ta réponse : elle la remplace. Tu as dit quelque chose de net, puis tu as fourni toi-même l'argument contre. C'est ton schéma documenté, la dévalorisation du positif, mais en temps réel : tu reçois un silence après ta réponse, tu lis le silence comme un désaccord, et tu désamorces avant qu'on t'attaque. Or le silence qui suit une réponse nette n'est presque jamais un désaccord — c'est quelqu'un qui réfléchit. Tu as appris une fois à dire « merci » sans désamorcer. C'est le même muscle.",
    travers:"Plus la réponse te coûte, plus tu ajoutes. Le volume de ta phrase de trop mesure exactement ton inconfort.",
    preuve:"Une fois dans la journée, tu as répondu et tu as tenu le silence qui suit sans le combler."
  },
  {
    id:"une", n:"Une idée par prise de parole", court:"une idée", e:"①",
    geste:"Tu choisis l'idée la plus forte et tu laisses tomber les deux autres. Pas de « et aussi ».",
    exemple:"Trois arguments corrects enchaînés en vingt secondes : la salle en retient zéro. Un seul argument, posé, avec sa conséquence : la salle le répète après la réunion. En entretien c'est pareil — un exemple chiffré bat trois exemples vagues.",
    mecanisme:"Au-delà d'une idée, celui qui écoute doit arbitrer entre tes arguments à ta place. Il ne le fait pas : il retient le dernier, ou rien. Empiler est une stratégie de couverture — si l'un ne passe pas, il reste les autres. C'est rationnel quand on craint le verdict et contre-productif quand on veut être entendu. Et c'est le format attendu là où tu vas : en conseil et en banque, on parle en une recommandation suivie de ses raisons, pas en liste.",
    travers:"Tu empiles quand tu veux prouver que tu maîtrises le sujet. Le résultat lu par la salle est l'inverse : trois arguments moyens font moins qu'un seul tenu.",
    preuve:"Tu repères une fois dans la journée le moment où tu allais dire « et aussi », et tu ne le dis pas."
  },
  {
    id:"regard", n:"Tenir le regard jusqu'au point final", court:"regard", e:"👁",
    geste:"Tu regardes la personne pendant que tu finis ta phrase, pas avant. Tu ne décroches pas sur la conclusion.",
    exemple:"« …et c'est pour ça que je ne signerais pas. » Si ton regard part sur « signerais », tu viens de retirer la phrase. Si tu tiens jusqu'au point, tu l'as dite.",
    mecanisme:"Décrocher le regard au moment de conclure est un geste d'apaisement : chez les primates, détourner les yeux désamorce le conflit. Tu l'exécutes exactement quand ta phrase devient engageante — c'est-à-dire exactement quand un verdict pourrait tomber. L'auditeur ne l'analyse pas, il le ressent : la personne vient d'affirmer quelque chose et de s'en excuser dans la même seconde. Tenir le regard trois secondes de plus que d'habitude suffit ; ce n'est pas un concours de fixation, on cligne, on respire.",
    travers:"Tu tiens très bien le regard quand tu écoutes, et tu le lâches quand tu conclus. C'est le profil de quelqu'un qui est à l'aise dans le rôle d'interlocuteur et pas dans celui d'auteur.",
    preuve:"Une conversation dans la journée où tu as tenu jusqu'au point final d'au moins une phrase engageante."
  }
];

window.PRES_FOND = [
  {
    id:"attention", t:"Pourquoi ta peur et ton manque de présence sont le même problème", e:"🎯",
    txt:"Commence par le fait : tu n'as jamais peur de sentir mauvais quand tu es seul. Jamais. Or ton corps, lui, ne sait pas qui est dans la pièce — il fait exactement la même chose seul ou en réunion. La variable n'est donc pas ton odeur. C'est le regard.\n\nCe que tu fais dans une pièce avec des inconnus a un nom en clinique : l'attention auto-focalisée. Tu construis en continu une image de toi vu de l'extérieur — ce que je dégage, ce que mon visage fait, s'ils ont remarqué — et tu la surveilles. Cette image n'est pas une information sur le monde : c'est une fabrication, alimentée par ta propre sensation, et tu la prends pour la perception des autres.\n\nMaintenant, définis le charisme. Quelqu'un te paraît présent quand son attention est sur toi. C'est tout. Ce n'est ni la voix, ni le vocabulaire, ni la carrure.\n\nLes deux sont le même curseur, dans les deux sens opposés. Et la bande passante est unique : tu ne peux pas être présent à quelqu'un pendant que tu te surveilles. Pas par manque de charisme — parce que le processeur est pris.\n\nD'où l'exercice qui fait les deux d'un coup. Dans chaque conversation, donne-toi une tâche d'observation externe : la couleur exacte de ses yeux, le nombre de fois où il dit « je », le mot qu'il répète sans s'en rendre compte. Ce n'est pas de la pleine conscience, c'est mécanique : la tâche occupe la place qu'occupait l'auto-surveillance. Deux effets, pour un seul geste. L'anxiété baisse, parce qu'elle a besoin de cette place pour tourner. Et tu parais présent, parce que tu regardes vraiment la personne.\n\nTu n'as donc pas sept chantiers. Sur ces deux-là, tu en as un."
  },
  {
    id:"habituation", t:"Ce qui se passe quand tu restes — et pourquoi sortir annule tout", e:"📉",
    txt:"Une anxiété qui monte redescend toute seule. Pas parce qu'on se raisonne, pas parce qu'on respire : parce qu'un système d'alarme qui sonne sans que rien n'arrive finit par cesser de sonner. En clinique on appelle ça l'habituation, et c'est la seule chose qui soigne vraiment une peur de ce type. Il n'y a pas de version plus rapide.\n\nLa condition est dure et unique : il faut rester jusqu'à ce que ça redescende. Si tu sors au pic, tu apprends l'inverse de ce que tu voulais. Ton cerveau enregistre deux choses — la pièce était dangereuse, et sortir m'a sauvé — et la prochaine fois l'alarme sonnera plus tôt et plus fort. C'est pour ça que ça fait quinze ans que ça ne s'arrange pas tout seul : chaque sortie est une séance d'entraînement, dans le mauvais sens.\n\nÇa explique aussi le détail que tu as rapporté sans le lire : que ça empire quand tu sens que tu ne peux pas partir. Tu le présentes comme une aggravation. C'est en réalité la preuve du mécanisme. Quand tu peux sortir, ton cerveau a son issue de secours et l'alarme reste gérable ; quand l'issue disparaît, il perd son anesthésiant, et tout ce qui était géré se présente d'un coup. La situation « je ne peux pas partir » n'est donc pas le pire cas à éviter. C'est le traitement.\n\nCe que tu notes ici sert à ça, et à rien d'autre : deux chiffres, l'anxiété en entrant et en sortant. Au bout de huit ou dix expositions, tu verras la courbe de toi-même. Sans trace écrite, ton cerveau n'enregistre rien et chaque fois repart de zéro — c'est documenté, et c'est la raison pour laquelle on note.\n\nUne exposition est réussie quand tu es resté. Pas quand l'anxiété a baissé. Si tu inverses les deux, tu viens de te fabriquer un score, et un score de plus à surveiller est un symptôme, pas un traitement."
  },
  {
    id:"verification", t:"La vérification fabrique le signal qu'elle cherche", e:"🚪",
    txt:"Ton comportement le plus coûteux est de sortir de la salle pour vérifier. Il se retourne de deux façons, et les deux sont mécaniques.\n\nLa première est physiologique. Ton nez s'adapte en quelques minutes à une odeur constante — c'est pour ça qu'on ne sent pas sa propre maison, et que l'invité la sent en entrant. L'air frais du couloir réinitialise cette adaptation. Au retour dans la salle, tu reçois donc une bouffée que les autres, restés dedans, ne reçoivent pas du tout. Autrement dit : la vérification fabrique le signal. Tu sors parce que tu as peur de sentir, et tu reviens en sentant quelque chose. La boucle se referme toute seule, et elle se referme sur une erreur de physiologie, pas sur un fait.\n\nLa seconde est sociale, et elle est la plus chère. Ce qui se remarque dans un travail de groupe de trois heures, ce n'est jamais une odeur. C'est quelqu'un qui sort quatre fois. Le comportement que tu as adopté pour ne pas être repéré est précisément le seul qui te repère.\n\nLe reste de la famille fonctionne pareil : te renifler, sur-déodorer, t'asseoir à distance, scruter les visages pour chercher une réaction, demander confirmation. Chacun te soulage sur le moment et confirme à ton cerveau qu'il y avait bien un danger — sinon pourquoi aurais-tu eu besoin de t'en protéger ?\n\nEt ton check objectif, lui, est déjà fait. On te dit que tu sens bon, et tu l'as rangé dans « parfois ». Ce n'est pas une donnée ambiguë, c'est ta dévalorisation du positif en flagrant délit. Le protocole est donc clos sur ce point : interdiction de re-vérifier. Pas parce que la réponse est rassurante — parce que re-vérifier est le problème."
  },
  {
    id:"soustraction", t:"Les cinq leviers sont des soustractions", e:"➖",
    txt:"Relis les cinq. La pause : arrêter de combler. Finir en descendant : arrêter de demander la permission. Ne rien ajouter : arrêter de désamorcer. Une idée : arrêter d'empiler. Tenir le regard : arrêter de décrocher.\n\nAucun ne te demande de produire quelque chose. Tous te demandent de cesser une manœuvre. C'est exactement ce que tu avais formulé toi-même : ce qui est vrai se soustrait, ça ne s'ajoute pas.\n\nLa conséquence est pratique, et elle va contre tout ce que vend le marché du développement personnel. On ne devient pas charismatique en se travaillant. On le devient en arrêtant de se regarder. Les cinq gestes ci-dessus sont cinq façons de retirer la main de la manœuvre — et il n'y a rien derrière à ajouter."
  },
  {
    id:"mots", t:"Pourquoi « vicissitudes » te dessert", e:"🗣",
    txt:"Deux versions de la même intervention.\n\n« Les vicissitudes du marché nous imposent la prudence sur la valorisation. »\n\n« Le marché a tourné trois fois en six mois. On ne peut pas caler le prix sur un spot. »\n\nLa seconde n'a aucun mot rare et écrase la première. Le mécanisme : à l'oral, un mot rare déplace l'attention du contenu vers celui qui parle. La salle entend le mot, pas l'idée — et elle entend surtout que tu l'avais préparé. C'est l'effet exact que tu cherches à éviter. Placer un mot est un comportement de sécurité de plus : une preuve de légitimité posée sur la table avant qu'on te l'ait demandée.\n\nCe qui fait un vocabulaire d'orateur n'est pas la rareté, c'est la précision des verbes. « Ça a baissé », « ça s'est tassé », « ça s'est érodé », « ça s'est contracté », « ça s'est effondré » : cinq mots ordinaires, cinq vitesses différentes, cinq diagnostics différents. Choisir le bon des cinq, c'est ce qui fait entendre que tu sais de quoi tu parles. Dire « vicissitudes » fait entendre que tu as révisé.\n\nLa règle pratique : les mots rares à l'écrit, où le lecteur a le temps et où la précision paie. À l'oral, des mots ordinaires et des verbes justes."
  }
];

window.PRES_PALIERS = [
  { id:"metro", n:"Le métro à l'heure de pointe", e:"🚇", d:"10 min",
    quoi:"Debout au milieu du wagon, pas près des portes. Trois stations minimum sans changer de place.",
    compte:"Ne pas te décaler, ne pas descendre une station plus tôt, ne pas te tourner vers la vitre." },
  { id:"salle", n:"Un cours collectif en salle", e:"🥊", d:"45-60 min",
    quoi:"Boxe, renfo, n'importe quel cours fermé avec des gens. Du début à la fin.",
    compte:"Rester dans la salle pendant les pauses. C'est précisément là que tu sortirais." },
  { id:"club", n:"Une partie longue en club d'échecs", e:"♟", d:"2-4 h",
    quoi:"Cadence lente, en face d'un inconnu, à 80 cm, dans le silence.",
    compte:"Le palier le mieux calibré que tu puisses trouver : sortir te coûte littéralement du temps à la pendule, et tu es déjà chez toi dans ce cadre." },
  { id:"tournoi", n:"Un tournoi le week-end", e:"🏆", d:"la journée",
    quoi:"Plusieurs rondes, mêmes gens toute la journée, salle fermée.",
    compte:"Le palier haut. À ne pas tenter avant d'avoir tenu les trois premiers sans sortir." },
  { id:"autre", n:"Autre situation", e:"📍", d:"—",
    quoi:"Toute pièce fermée, avec des gens, d'où tu ne peux pas partir sans que ça se voie.",
    compte:"Même règle : tu entres, tu notes, tu restes, tu notes." }
];

window.PRES_SECU = [
  { id:"sortir", n:"Sortir de la salle pour vérifier", cle:1,
    pourquoi:"Le plus coûteux des six, et le seul qui te fasse repérer. L'air frais réinitialise ton nez : au retour, la bouffée est plus forte qu'elle ne l'était. La vérification fabrique le signal.",
    txt:"Commence par la physiologie, parce qu'elle est mécanique et qu'elle ne se discute pas. Ton nez s'adapte à une odeur constante en quelques minutes — c'est l'adaptation olfactive, et c'est pour ça que tu ne sens pas ta propre maison alors que l'invité la sent en entrant.\n\nMaintenant déroule ce qui se passe quand tu sors. Dans le couloir, l'air neuf réinitialise cette adaptation. Tu rentres dans la salle, et tu reçois une bouffée que les autres — restés dedans, donc adaptés depuis une heure — ne reçoivent pas du tout. Tu en conclus que ça sent. Tu ressortiras donc plus tôt la prochaine fois.\n\nLis bien la boucle : tu es sorti parce que tu avais peur de sentir, et c'est le fait d'être sorti qui t'a fait sentir quelque chose. La vérification ne mesure pas le problème, elle le fabrique. Et elle le fabrique à chaque tour, de plus en plus vite.\n\nLe deuxième coût est social, et il est plus cher encore. Ce qui se remarque dans un travail de groupe de trois heures, ce n'est jamais une odeur — c'est quelqu'un qui sort quatre fois. Le geste que tu as adopté pour ne pas être repéré est exactement celui qui te repère. Tu as construit, sans le vouloir, le scénario que tu redoutes.",
    lacher:"Celui-ci ne se réduit pas, il s'arrête. On gradue la SITUATION — commencer par trente minutes plutôt que trois heures — jamais le comportement : sortir « seulement deux fois au lieu de quatre » garde le mécanisme entier et t'apprend juste à négocier avec lui. Tu entres en ayant décidé avant d'entrer que tu ne sortiras pas, et la pause pipi se prend quand les autres la prennent." },

  { id:"renifler", n:"Me renifler discrètement",
    pourquoi:"Ta propre perception n'est pas une information sur ce que les autres sentent — c'est la sensation que l'anxiété amplifie. Chaque contrôle confirme à ton cerveau qu'il y avait un danger.",
    txt:"Fais l'expérience maintenant, elle prend trois secondes. Porte ton attention sur ton pied gauche, à l'intérieur de ta chaussure. Tu le sens — le tissu, la pression, la température. Il y a dix secondes tu ne sentais rien du tout, et rien n'a changé dans ton pied.\n\nC'est l'amplification attentionnelle, et elle vaut pour toutes les sensations corporelles : chercher une sensation suffit à la produire. Un nez qui cherche une odeur en trouve une. Toujours. Ce que tu ramènes de ton contrôle n'est donc jamais une mesure, c'est le produit du contrôle lui-même.\n\nIl y a une deuxième erreur empilée sur la première, et c'est la plus importante : même si tu sentais quelque chose, ta perception ne dit rien de ce que les autres perçoivent. Ton nez est à vingt centimètres de ton aisselle, pas à un mètre quatre-vingts dans une pièce ventilée. Tu prends la mesure la plus défavorable qui existe et tu la traites comme le verdict de la salle.\n\nEt c'est aussi le plus visible des gestes « discrets ». Le mouvement du menton vers l'épaule se lit à trois mètres.",
    lacher:"Tu ne mets rien à la place — un geste de remplacement serait le même comportement déguisé. Tu rediriges : quand l'impulsion vient, tu la laisses passer sans l'exécuter et tu te donnes la tâche d'observation externe (la couleur de ses yeux, le mot qu'il répète). L'impulsion dure moins longtemps que tu ne le crois quand on ne la nourrit pas." },

  { id:"deo", n:"Sur-déodorer, me reparfumer dans la journée",
    pourquoi:"Une couche de plus n'ajoute pas de sécurité, elle ajoute une preuve : si je dois en remettre, c'est qu'il y avait un problème. Une fois le matin, et c'est tout.",
    txt:"Le problème n'est pas le déodorant, c'est le moment où tu le remets. Une routine fixe du matin ne dit rien à ton cerveau : tout le monde fait ça. Une couche supplémentaire à 14 h lui dit quelque chose de précis — il y avait un risque, et je viens de m'en protéger. Le danger est confirmé par ton propre geste, sans qu'aucune information extérieure ne soit jamais entrée.\n\nC'est la logique de la précaution qui se prend elle-même comme preuve. Tu ne peux pas en sortir par la précaution, puisque c'est elle qui alimente la conclusion.\n\nIl y a en plus un effet pratique que tu n'as pas intérêt à ignorer. Parfum sur déodorant sur spray, réappliqués trois fois dans la journée, produisent une odeur composite forte et, elle, réellement perceptible à distance. C'est le seul scénario de ta liste où quelqu'un pourrait vraiment remarquer quelque chose — et c'est le remède qui le crée, pas le problème de départ.",
    lacher:"Tu décides d'une routine fixe le matin, une fois, à froid : douche, déodorant, vêtements propres. Tu l'écris, et tu n'y touches plus de la journée. La règle n'est pas « moins de déodorant », elle est « aucun ajustement en fonction de ce que je ressens » — l'ajustement est précisément le symptôme." },

  { id:"distance", n:"M'asseoir loin, me tenir à distance",
    pourquoi:"La distance évite le verdict et empêche l'habituation : tu ne découvres jamais que de près il ne se passe rien.",
    txt:"C'est un évitement, mais discret — personne ne le voit, et toi-même tu peux le justifier après coup : cette place était plus pratique, j'étais arrivé en avance, j'aime bien être au bout. C'est ce qui le rend durable là où sortir de la salle finit par te coûter cher.\n\nSon effet est pourtant le même, et il est précis : il empêche l'infirmation. Pour que ta peur s'éteigne, il faut que tu vives la situation complète et que rien n'arrive. Assis à deux mètres, tu ne découvres jamais qu'à cinquante centimètres il ne se passe rien non plus. La preuve rassurante existe, elle est disponible toutes les semaines, et la distance te prive d'elle à chaque fois.\n\nIl y a pire. La distance physique se lit socialement, et elle ne se lit pas comme de la pudeur : elle se lit comme de la froideur ou du désintérêt. Les gens se tiennent alors un peu plus loin de toi en retour. Tu observes cette réaction, et tu l'interprètes comme la confirmation de ton odeur. La boucle s'est bouclée sans qu'aucune odeur n'ait jamais existé.",
    lacher:"Tu t'assieds à la place libre la plus proche, pas à celle que tu aurais choisie. Pas la plus exposée de la pièce — la première, simplement, comme quelqu'un qui ne calcule pas. Le calcul est le symptôme, l'emplacement n'a aucune importance." },

  { id:"visages", n:"Scruter les visages pour chercher une réaction",
    pourquoi:"Tu trouveras toujours quelque chose — un nez qui gratte, un regard qui passe. Un détecteur réglé pour ne jamais rien manquer ne produit que des faux positifs.",
    txt:"Fais le calcul, il est accablant. Six personnes autour d'une table, un coup d'œil toutes les deux minutes pendant deux heures : soixante tours, six visages, trois cent soixante observations. Sur trois cent soixante observations, combien de nez grattés, de soupirs, de reniflements de personne enrhumée, de fenêtres entrouvertes, de regards qui passent sur toi en allant ailleurs ? Des dizaines. C'est le bruit de fond normal d'un groupe humain assis deux heures.\n\nTon détecteur est réglé pour ne jamais rien manquer. Un détecteur réglé ainsi ne produit presque que des faux positifs — c'est une propriété mathématique du réglage, pas un défaut de ton jugement. Tu trouveras toujours ton signal, y compris dans une pièce où tu sens objectivement bon.\n\nEt la recherche se paie deux fois. Elle coûte toute l'attention que tu pourrais mettre sur la réunion, c'est-à-dire exactement la bande passante dont tu aurais besoin pour être présent. Quelqu'un qui balaie les visages toutes les deux minutes a l'air absent, et son regard est le vrai comportement remarquable de la salle.",
    lacher:"Une règle simple : tu regardes la personne qui parle, pendant qu'elle parle, et rien d'autre. Pas de balayage. Ce n'est pas un effort de volonté contre l'impulsion, c'est une tâche concrète qui occupe la place — et c'est la même que l'observation externe." },

  { id:"demander", n:"Demander confirmation à quelqu'un",
    pourquoi:"Le soulagement dure dix minutes et la question revient plus forte. Ton check objectif est déjà fait une fois : on te dit que tu sens bon. Le dossier est clos.",
    txt:"La demande de réassurance a une signature reconnaissable : le soulagement est réel, immédiat, et il ne dure pas. Une heure plus tard le doute est revenu, et il revient avec une question de second ordre que la réponse ne peut pas atteindre — elle a dit non, mais elle le dirait de toute façon ; elle n'a pas fait attention ; elle ne voulait pas me vexer.\n\nLa raison est structurelle. Ta question n'est pas une question d'information. Si elle en était une, une seule réponse claire l'aurait réglée définitivement, comme pour n'importe quel fait vérifiable. Elle est une demande d'apaisement, et l'apaisement se consomme : il faut en reprendre, de plus en plus souvent, et la dose cesse de faire effet.\n\nChaque demande fait aussi passer le verdict à l'extérieur. Tu délègues à l'autre le droit de dire si tu es acceptable dans une pièce, et tu renforces l'idée que ce droit ne t'appartient pas.\n\nEt ton dossier est déjà clos, factuellement. On te dit que tu sens bon — tu l'as rapporté toi-même, et tu l'as rangé dans « parfois ». Ce n'est pas une donnée ambiguë, c'est ta dévalorisation du positif en flagrant délit : tu as reçu la réponse que tu cherches et tu l'as classée comme du bruit.",
    lacher:"Interdiction de re-vérifier, et ce n'est pas parce que la réponse est rassurante — c'est parce que re-vérifier est le problème. Si la question monte, tu la laisses là sans la poser, et tu notes l'heure. Tu verras qu'elle redescend seule, exactement comme l'anxiété d'une exposition où tu es resté." }
];
