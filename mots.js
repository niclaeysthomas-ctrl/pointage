/* ═══════════════════════════════════════════════════════════════════
   ✒️ LES MOTS — un mot par jour, et l'histoire derrière
   Des mots anciens ou oubliés qu'on peut encore placer sans ridicule.
   Chaque fiche porte la définition, l'histoire du mot, et un exemple.

   Deux séries : les trente-deux premiers mots, puis soixante de plus
   (02/12/2026) — rhétorique, droit et finance, astrologie fossilisée dans
   la langue courante, emprunts arabes, doublets savant/populaire, noms
   propres devenus communs, et quelques contresens répandus.
   Quand une étymologie est discutée, la fiche le dit au lieu de trancher.

   Pour en ajouter un : copie un bloc, donne-lui un id unique.
   type "regle" est prévu pour les règles de grammaire (même deck,
   même répétition espacée) : mot = la règle, hist = le pourquoi.
   ═══════════════════════════════════════════════════════════════════ */
window.MOTS = [

{id:"anthracite", mot:"anthracite", nat:"nom m. et adj.", reg:"courant",
 def:"Un gris très sombre, presque noir, avec un reflet froid. À l'origine, la variété de charbon la plus dure et la plus brillante.",
 hist:"Du grec <i>anthrax, anthrakos</i>, « charbon ». Le même mot a donné <b>anthracose</b>, la maladie des poumons des mineurs, et le nom savant du charbon, la maladie du bétail — les Anglais disent encore <i>anthrax</i>. Le gris d'un costume et une maladie du bétail portent donc le même ancêtre.",
 ex:"Un ciel anthracite, de ceux qui n'annoncent même pas la pluie."},

{id:"peremptoire", mot:"péremptoire", nat:"adjectif", reg:"soutenu",
 def:"Qui n'admet pas la contradiction. Se dit d'un ton, d'un argument, d'un refus.",
 hist:"Du latin <i>perimere</i>, « détruire, anéantir ». En droit romain, l'exception <i>peremptoria</i> ne discutait pas l'affaire : elle éteignait l'action. D'où la nuance exacte du mot aujourd'hui — un argument péremptoire ne convainc pas, il clôt.",
 ex:"« C'est ainsi », dit-il d'un ton péremptoire, et personne ne reprit la parole."},

{id:"lapalissade", mot:"lapalissade", nat:"nom f.", reg:"courant",
 def:"Une évidence énoncée comme une découverte.",
 hist:"Jacques II de Chabannes, seigneur de La Palice, meurt à Pavie en 1525. Ses soldats lui font une chanson : « un quart d'heure avant sa mort, il faisait encore envie ». Le vieux <i>f</i> se lisant comme un <i>s</i>, on a chanté « il était encore en vie » — et un hommage au courage d'un maréchal est devenu le nom d'une sottise.",
 ex:"Dire qu'une entreprise déficitaire perd de l'argent est une lapalissade."},

{id:"laconique", mot:"laconique", nat:"adjectif", reg:"courant",
 def:"Qui s'exprime en très peu de mots.",
 hist:"De la <b>Laconie</b>, la région de Sparte. Les Spartiates méprisaient les longs discours. Philippe II de Macédoine leur aurait écrit : « Si j'entre en Laconie, je vous détruirai. » Ils répondirent un seul mot : « Si. »",
 ex:"Sa réponse fut laconique, et d'autant plus difficile à contredire."},

{id:"sybarite", mot:"sybarite", nat:"nom et adj.", reg:"littéraire",
 def:"Qui recherche les plaisirs raffinés et le confort, jusqu'à la mollesse.",
 hist:"De <b>Sybaris</b>, colonie grecque du sud de l'Italie, détruite en 510 av. J.-C. Sa réputation de luxe était telle que les Anciens racontaient que les Sybarites bannissaient les coqs pour dormir plus tard.",
 ex:"Un sybarite qui tient le café filtre pour une violence inutile."},

{id:"ostracisme", mot:"ostracisme", nat:"nom m.", reg:"courant",
 def:"L'exclusion décidée par un groupe contre l'un des siens.",
 hist:"Du grec <i>ostrakon</i>, le tesson de poterie. À Athènes, on écrivait sur un tesson le nom du citoyen jugé trop puissant ; au-delà d'un certain nombre de voix, il partait pour dix ans. Un vote d'exil écrit sur un morceau de pot cassé.",
 ex:"L'ostracisme poli d'une équipe qui cesse simplement de vous écrire."},

{id:"sardonique", mot:"sardonique", nat:"adjectif", reg:"soutenu",
 def:"D'une ironie amère et grimaçante. Se dit surtout d'un rire ou d'un sourire.",
 hist:"Les Anciens parlaient du « rire sardonien », attribué à une plante de <b>Sardaigne</b> dont l'ingestion crispait les muscles du visage en un rictus. Le mot garde cette torsion : un rire sardonique n'est pas joyeux, il est contracté.",
 ex:"Il accueillit la promotion de son rival d'un sourire sardonique."},

{id:"atrabilaire", mot:"atrabilaire", nat:"adjectif", reg:"littéraire",
 def:"D'humeur noire, irascible et sombre.",
 hist:"Du latin <i>atra bilis</i>, « bile noire ». La médecine antique expliquait les caractères par quatre humeurs : le sang, le flegme, la bile jaune et la bile noire. Un excès de cette dernière faisait le mélancolique et le hargneux. La théorie est morte, l'adjectif a survécu — comme <b>flegmatique</b> et <b>sanguin</b>.",
 ex:"Un patron atrabilaire que tout le service apprend à éviter le lundi."},

{id:"dedale", mot:"dédale", nat:"nom m.", reg:"courant",
 def:"Un enchevêtrement de chemins, ou de raisonnements, où l'on se perd.",
 hist:"<b>Dédale</b> est l'architecte du labyrinthe de Crète, celui qui construisit la prison du Minotaure — puis s'y trouva enfermé, et s'en échappa par les airs. Le nom propre de l'ingénieur est devenu le nom commun de son piège.",
 ex:"Le dédale administratif qui sépare une idée d'une signature."},

{id:"quintessence", mot:"quintessence", nat:"nom f.", reg:"soutenu",
 def:"Ce qu'il y a de plus pur et de plus caractéristique dans une chose.",
 hist:"La « cinquième essence ». Aux quatre éléments d'Aristote — terre, eau, air, feu — s'ajoutait un cinquième, l'éther des sphères célestes, incorruptible. Les alchimistes cherchaient à l'extraire des corps par distillations répétées. D'où le sens moderne : ce qui reste quand on a tout retiré.",
 ex:"Ces trois pages sont la quintessence d'un rapport qui en faisait cent."},

{id:"sinecure", mot:"sinécure", nat:"nom f.", reg:"courant",
 def:"Un emploi bien rémunéré qui ne demande presque aucun travail.",
 hist:"Du latin <i>sine cura</i>, « sans charge d'âmes ». C'était un bénéfice ecclésiastique attaché à aucune paroisse : le revenu sans les fidèles. L'expression « ce n'est pas une sinécure » conserve le mot dans sa seule forme négative.",
 ex:"Le poste a un beau titre, mais ce n'est pas une sinécure."},

{id:"tergiverser", mot:"tergiverser", nat:"verbe", reg:"soutenu",
 def:"User de détours pour éviter de décider ou de répondre.",
 hist:"Du latin <i>tergum vertere</i>, « tourner le dos ». Le mot décrit littéralement le mouvement de celui qui se détourne plutôt que d'affronter. Il dit donc plus qu'« hésiter » : il y a de l'évitement dedans.",
 ex:"Trois réunions à tergiverser avant d'avouer que le budget n'existait pas."},

{id:"velleite", mot:"velléité", nat:"nom f.", reg:"soutenu",
 def:"Une intention faible, qui ne va jamais jusqu'à l'acte.",
 hist:"Du latin <i>velle</i>, « vouloir ». Les scolastiques distinguaient la <i>voluntas</i>, volonté qui agit, de la <i>velleitas</i>, volonté qui reste au seuil. Le mot nomme exactement cette moitié de décision.",
 ex:"Une velléité de reprise du sport, morte le mardi suivant."},

{id:"impecunieux", mot:"impécunieux", nat:"adjectif", reg:"littéraire",
 def:"Qui manque d'argent.",
 hist:"De <i>pecunia</i>, l'argent, lui-même formé sur <i>pecus</i>, le bétail : à Rome, la richesse se comptait en têtes de bêtes. Le même ancêtre a donné <b>pécuniaire</b> et <b>peculium</b>, le pécule.",
 ex:"Un étudiant impécunieux mais remarquablement bien habillé."},

{id:"truculent", mot:"truculent", nat:"adjectif", reg:"courant",
 def:"Haut en couleur, savoureux, excessif avec verve.",
 hist:"Du latin <i>trux, trucis</i> : farouche, cruel, menaçant. Au XVI<sup>e</sup> siècle, un personnage truculent était effrayant. Le mot a glissé de la terreur au pittoresque — un bel exemple de ce que les linguistes appellent l'amélioration du sens.",
 ex:"Un récit truculent, où chaque dîner tourne au pugilat."},

{id:"byzantin", mot:"byzantin", nat:"adjectif", reg:"courant",
 def:"D'une subtilité excessive et stérile. Se dit d'une discussion, d'une querelle.",
 hist:"De <b>Byzance</b>. On raconte que ses théologiens débattaient encore du sexe des anges quand les Ottomans étaient aux portes. La légende est probablement une invention postérieure, mais l'adjectif en est né et il a gardé sa charge : discuter byzantin, c'est raffiner pendant que la maison brûle.",
 ex:"Une querelle byzantine sur la police de caractères du rapport."},

{id:"candidat", mot:"candidat", nat:"nom", reg:"courant",
 def:"Celui qui postule à une fonction, à un poste.",
 hist:"Du latin <i>candidus</i>, « blanc éclatant ». À Rome, le prétendant à une magistrature se présentait en toge blanchie à la craie, signe visible de pureté d'intention. Le même mot a donné <b>candide</b> et <b>candeur</b> — le candidat et l'innocence sont cousins, ce qui ne manque pas de sel.",
 ex:"Quarante candidats, une toge blanche et beaucoup d'intentions."},

{id:"obsequieux", mot:"obséquieux", nat:"adjectif", reg:"soutenu",
 def:"Poli avec excès, jusqu'à la servilité.",
 hist:"Du latin <i>obsequium</i>, la complaisance, formé sur <i>sequi</i>, « suivre ». Le même verbe a donné <b>obsèques</b> : le cortège qui suit. L'obséquieux est celui qui suit de trop près.",
 ex:"Un accueil obséquieux, qui met mal à l'aise avant même de s'asseoir."},

{id:"desinvolte", mot:"désinvolte", nat:"adjectif", reg:"courant",
 def:"D'une aisance un peu trop libre, qui frôle le sans-gêne.",
 hist:"De l'espagnol <i>desenvuelto</i>, « déroulé, dégagé », de <i>envolver</i>, envelopper. Être désinvolte, c'est littéralement n'être pas empaqueté : sans la gêne de ce qui vous enveloppe. Le mot garde cette image d'un corps qui ne s'embarrasse de rien.",
 ex:"Il annonça son départ d'un ton si désinvolte qu'on crut à une plaisanterie."},

{id:"forcene", mot:"forcené", nat:"adjectif et nom", reg:"courant",
 def:"Qui agit avec une violence ou un acharnement hors de tout contrôle.",
 hist:"Rien à voir avec « forcer ». De l'ancien français <i>forsené</i> : <i>fors</i>, « hors de », et <i>sen</i>, le bon sens — hors du sens. Un travailleur forcené travaille littéralement hors de sa raison.",
 ex:"Un lecteur forcené : trois livres par semaine, et tous annotés."},

{id:"hagard", mot:"hagard", nat:"adjectif", reg:"courant",
 def:"Qui a l'air égaré, le regard fixe et effaré.",
 hist:"Terme de fauconnerie : le faucon <i>hagard</i> était celui capturé adulte, déjà formé à la liberté, et qu'on ne domestiquait jamais tout à fait. Son œil restait sauvage. Le mot a quitté la volerie en gardant ce regard.",
 ex:"Il sortit de l'examen hagard, incapable de dire ce qu'il avait écrit."},

{id:"rocambolesque", mot:"rocambolesque", nat:"adjectif", reg:"courant",
 def:"Rempli de péripéties invraisemblables.",
 hist:"De <b>Rocambole</b>, héros d'une série de romans-feuilletons de Ponson du Terrail, dans les années 1850-1870. Les rebondissements y étaient si outranciers que le nom du personnage est devenu un adjectif. L'auteur est oublié ; son héros est passé dans le dictionnaire.",
 ex:"Une histoire rocambolesque de valise oubliée dans un train de nuit."},

{id:"scrupule", mot:"scrupule", nat:"nom m.", reg:"courant",
 def:"L'inquiétude morale qui retient d'agir ; l'exigence minutieuse.",
 hist:"Du latin <i>scrupulus</i>, le petit caillou pointu. Celui qui entre dans la sandale et qu'on sent à chaque pas. Cicéron employait déjà l'image pour le souci moral : quelque chose de minuscule et d'impossible à ignorer.",
 ex:"Il rendit l'argent sans scrupule — ce qui était précisément le problème."},

{id:"stoique", mot:"stoïque", nat:"adjectif", reg:"courant",
 def:"Qui supporte la douleur et l'adversité sans se plaindre.",
 hist:"Du grec <i>stoa</i>, le portique. Zénon de Citium enseignait sous le <b>Portique peint</b> d'Athènes, vers 300 av. J.-C. ; ses élèves furent nommés d'après le lieu, faute d'autre nom. Toute une philosophie désignée par son adresse.",
 ex:"Stoïque devant la file d'attente, il n'a même pas regardé son téléphone."},

{id:"cynique", mot:"cynique", nat:"adjectif et nom", reg:"courant",
 def:"Qui affiche son mépris des conventions et des sentiments.",
 hist:"Du grec <i>kuon, kunos</i>, « chien ». Les disciples d'Antisthène et de Diogène vivaient délibérément comme des chiens — dehors, sans biens, sans pudeur — pour montrer l'inutilité des conventions. L'insulte est devenue le nom de l'école, puis un trait de caractère.",
 ex:"Une lecture cynique des chiffres : ils ne mentent pas, ils ont été choisis."},

{id:"pusillanime", mot:"pusillanime", nat:"adjectif", reg:"littéraire",
 def:"Qui manque de courage et d'audace ; petitement craintif.",
 hist:"Du latin <i>pusillus animus</i>, « âme petite ». Son exact contraire existe et s'emploie encore : <b>magnanime</b>, <i>magnus animus</i>, la grande âme. Les deux mots forment une paire que le français a conservée entière.",
 ex:"Un conseil d'administration pusillanime, qui reporte tout d'un trimestre."},

{id:"atermoyer", mot:"atermoyer", nat:"verbe", reg:"soutenu",
 def:"Remettre à plus tard, gagner du temps.",
 hist:"Formé sur <b>terme</b> au sens juridique : la date d'échéance d'une dette. Atermoyer, c'était obtenir du créancier le report du terme. Le vocabulaire de l'impayé est devenu celui de la procrastination.",
 ex:"On a atermoyé six mois, le prix avait doublé entre-temps."},

{id:"palimpseste", mot:"palimpseste", nat:"nom m.", reg:"littéraire",
 def:"Un manuscrit dont on a gratté le texte pour en écrire un autre — et, au figuré, tout ce qui laisse voir ses couches anciennes.",
 hist:"Du grec <i>palin</i>, « de nouveau », et <i>psên</i>, « gratter ». Le parchemin coûtait cher : on effaçait. Des textes antiques perdus ont été retrouvés sous des textes médiévaux, dont un traité d'Archimède lu sous des prières du XIII<sup>e</sup> siècle.",
 ex:"Ce quartier est un palimpseste : chaque façade cache la précédente."},

{id:"apocryphe", mot:"apocryphe", nat:"adjectif", reg:"soutenu",
 def:"Dont l'authenticité n'est pas établie ; faussement attribué.",
 hist:"Du grec <i>apokruphos</i>, « caché ». Désignait d'abord les écrits tenus à l'écart du canon religieux — non pas faux, mais réservés. Le soupçon est venu plus tard, et il est resté : une citation apocryphe est une citation qu'on prête à quelqu'un qui ne l'a jamais dite.",
 ex:"La moitié des phrases attribuées à Churchill sont apocryphes."},

{id:"outrecuidance", mot:"outrecuidance", nat:"nom f.", reg:"littéraire",
 def:"Une présomption effrontée ; le fait de se croire plus qu'on n'est.",
 hist:"D'<i>outre</i> et de l'ancien verbe <i>cuidier</i>, « croire, penser » (du latin <i>cogitare</i>). L'outrecuidant se croit au-delà de ce qu'il est. Le verbe <i>cuidier</i> a disparu du français courant, mais il survit entier dans ce mot — et dans <b>cuistre</b>, son lointain cousin.",
 ex:"Il eut l'outrecuidance de corriger le conférencier sur sa propre thèse."},

{id:"roboratif", mot:"roboratif", nat:"adjectif", reg:"rare",
 def:"Qui fortifie, qui redonne de la vigueur.",
 hist:"Du latin <i>robur</i>, le chêne — et par extension la force. Le même mot a donné <b>robuste</b> et <b>corroborer</b>, littéralement « fortifier ensemble » : une preuve corrobore une thèse comme on consolide une charpente.",
 ex:"Un café roboratif et deux heures de sommeil : le dossier était rendu."},

{id:"procrastination", mot:"procrastination", nat:"nom f.", reg:"courant",
 def:"La tendance à remettre systématiquement au lendemain.",
 hist:"Du latin <i>pro</i>, « en avant », et <i>crastinus</i>, « de demain », formé sur <i>cras</i>, demain. Le mot dit exactement l'opération : pousser la chose dans le lendemain. Sénèque en faisait déjà le reproche central de ses lettres à Lucilius.",
 ex:"La procrastination est rarement de la paresse : c'est souvent de l'évitement."},
/* ─────────────── DEUXIÈME SÉRIE ─────────────── */

{id:"specieux", mot:"spécieux", nat:"adjectif", reg:"soutenu",
 def:"Qui a l'apparence du vrai sans en avoir la solidité. Se dit d'un argument, d'un prétexte, d'un raisonnement.",
 hist:"Du latin <i>speciosus</i>, « de belle apparence », formé sur <i>species</i>, l'aspect, lui-même issu de <i>specere</i>, « regarder ». Même famille que <b>spectacle</b>, <b>spécimen</b> et <b>inspecter</b> : tout y est affaire de ce qui se donne à voir. Un argument spécieux est donc exactement cela — un argument qui se laisse regarder, pas vérifier.",
 ex:"Le raisonnement est spécieux : la prémisse ne tient que si l'on admet sa conclusion."},

{id:"fiduciaire", mot:"fiduciaire", nat:"adjectif", reg:"courant",
 def:"Qui repose sur la confiance. En finance, se dit d'une monnaie ou d'une valeur qui ne vaut que par la foi qu'on a dans son émetteur.",
 hist:"Du latin <i>fiducia</i>, « confiance », formé sur <i>fides</i>, la foi donnée. La même racine a produit <b>fidèle</b>, <b>confiance</b> et <b>perfide</b> — <i>per fidem</i>, celui qui traverse la foi jurée. Un billet de banque n'est rien d'autre qu'un morceau de papier sur lequel on a juré quelque chose.",
 ex:"Toute la discussion sur les stablecoins tient dans ce mot : fiduciaire veut dire que quelqu'un doit répondre."},

{id:"desastre", mot:"désastre", nat:"nom m.", reg:"courant",
 def:"Un malheur de grande ampleur, une déroute complète.",
 hist:"De l'italien <i>disastro</i> : le préfixe péjoratif <i>dis-</i> et <i>astro</i>, l'astre. Littéralement, une mauvaise étoile. La langue a gardé le mot quand elle a cessé de croire à l'astrologie — comme pour <b>malotru</b>, <b>influence</b> et <b>considérer</b>, tous nés de la même croyance.",
 ex:"Le closing fut un désastre, et pas seulement au sens figuré du mot."},

{id:"draconien", mot:"draconien", nat:"adjectif", reg:"courant",
 def:"D'une sévérité extrême. Se dit de lois, de mesures, de conditions.",
 hist:"De <b>Dracon</b>, qui met par écrit les lois d'Athènes vers 621 av. J.-C. Presque tout y est puni de mort, le vol de légumes compris. On prête à l'orateur Démade le mot que ces lois étaient écrites avec du sang et non avec de l'encre. Solon les abrogea une génération plus tard, sauf celles sur l'homicide.",
 ex:"Des covenants draconiens, négociés par une banque qui n'avait aucune envie de prêter."},

{id:"achalande", mot:"achalandé", nat:"adjectif", reg:"courant",
 def:"Qui a beaucoup de clients. <b>Et non</b> : bien approvisionné — c'est le contresens le plus répandu du français commercial.",
 hist:"De <b>chaland</b>, l'ancien mot pour le client, participe présent du verbe <i>chaloir</i>, « importer, tenir à cœur » (du latin <i>calere</i>, être chaud). Il en reste la tournure <i>peu me chaut</i>. Le chaland, c'est donc celui à qui l'on tient. Une boutique bien achalandée est pleine de monde, pas pleine de marchandise.",
 ex:"Dire d'une cave qu'elle est bien achalandée, c'est parler de ses clients, pas de ses bouteilles."},

{id:"chiffre", mot:"chiffre", nat:"nom m.", reg:"courant",
 def:"Le signe qui note un nombre — et, par extension, le code secret.",
 hist:"De l'arabe <i>ṣifr</i>, « vide », qui traduisait le sanskrit <i>śūnya</i>, le zéro des mathématiciens indiens. Le mot a suivi deux routes en Europe : par l'italien <i>zefiro</i> il a donné <b>zéro</b>, et par le latin médiéval <i>cifra</i> il a donné <b>chiffre</b>. Le nom de tous les nombres vient donc du nom du vide. Et comme les premiers Européens à utiliser ces signes passaient pour écrire en code, « chiffre » a aussi pris le sens de cryptogramme — d'où <b>déchiffrer</b>.",
 ex:"Les chiffres du mois, le chiffre d'affaires, le message chiffré : le même zéro arabe dans les trois."},

{id:"esclandre", mot:"esclandre", nat:"nom m.", reg:"courant",
 def:"Un éclat bruyant et public, une scène qui fait du bruit.",
 hist:"C'est le doublet populaire de <b>scandale</b> : le même latin <i>scandalum</i>, du grec <i>skandalon</i>, « la pierre où l'on bute, le piège ». Un mot est passé par la bouche des gens, l'autre a été repris tel quel par les clercs. La langue en est pleine : <b>hôtel</b> et <b>hôpital</b>, <b>frêle</b> et <b>fragile</b>, <b>raide</b> et <b>rigide</b>, <b>loyal</b> et <b>légal</b>.",
 ex:"Il a fait un esclandre en comité ; le scandale, lui, est venu après."},

{id:"aporie", mot:"aporie", nat:"nom f.", reg:"littéraire",
 def:"Une difficulté sans issue, un problème dont les deux solutions sont également intenables.",
 hist:"Du grec <i>aporia</i> : le préfixe privatif <i>a-</i> et <i>poros</i>, le passage, le gué. Littéralement, l'absence de passage. Les premiers dialogues de Platon s'arrêtent presque tous là : au <i>Lachès</i>, au <i>Charmide</i>, personne ne sait plus ce qu'est le courage ni la tempérance, et c'est le résultat recherché.",
 ex:"On est en pleine aporie : accepter la prémisse ruine la thèse, la refuser ruine l'exemple."},

{id:"creance", mot:"créance", nat:"nom f.", reg:"courant",
 def:"Le droit d'exiger un paiement. Au sens ancien, le fait de croire — qui survit dans « donner créance à ».",
 hist:"Du latin <i>credere</i>, « croire, confier ». La même racine a donné <b>crédit</b>, <b>credo</b>, <b>crédible</b> et la <b>crédence</b>, ce meuble où l'on goûtait les plats avant de les servir au prince : on y faisait l'épreuve de la confiance. Prêter et croire sont le même geste, et le français ne l'a jamais caché.",
 ex:"Une créance, c'est de la croyance avec une date d'échéance."},

{id:"influence", mot:"influence", nat:"nom f.", reg:"courant",
 def:"L'action qu'une personne ou une chose exerce sur une autre sans contrainte visible.",
 hist:"Du latin médiéval <i>influentia</i>, « écoulement vers » : le fluide que les astres étaient censés verser sur les hommes et décider de leur caractère. L'italien <i>influenza</i>, qui désignait une épidémie attribuée à cette même action des astres, a donné le nom anglais de la grippe. L'<b>influenceur</b> et l'<i>influenza</i> descendent du même ciel.",
 ex:"On parle d'influence comme d'un fluide, et c'est exactement ce que le mot voulait dire."},

{id:"mecene", mot:"mécène", nat:"nom m.", reg:"courant",
 def:"Celui qui finance les arts sans en attendre de retour commercial.",
 hist:"De <b>Caius Cilnius Maecenas</b>, chevalier étrusque et conseiller d'Auguste, qui protégea Virgile, Horace et Properce. Il ne gouvernait rien officiellement et refusa toute magistrature ; sa seule fonction connue de la postérité est d'avoir payé des poètes. Peu de reconversions ont aussi bien réussi.",
 ex:"Le fonds se présente en mécène ; le pacte d'actionnaires dit autre chose."},

{id:"decimer", mot:"décimer", nat:"verbe", reg:"courant",
 def:"Au sens strict, tuer une fraction d'un groupe — pas l'anéantir. L'usage courant l'a étendu, les puristes y résistent.",
 hist:"De la <i>decimatio</i> romaine : dans une unité coupable de lâcheté, les soldats étaient répartis par dix et chaque groupe tirait au sort celui que les neuf autres devaient exécuter eux-mêmes. Plutarque rapporte que Crassus la rétablit pendant la guerre contre Spartacus. Décimer, c'est donc un sur dix, et le châtiment visait autant les survivants que la victime.",
 ex:"« L'équipe a été décimée » dit, à la lettre, qu'il en reste neuf sur dix."},

{id:"hasard", mot:"hasard", nat:"nom m.", reg:"courant",
 def:"Ce qui arrive sans cause assignable ni intention.",
 hist:"On le rattache à l'arabe <i>az-zahr</i>, le dé, arrivé par l'espagnol <i>azar</i> — le détail du parcours reste discuté. Le mot a d'abord nommé un jeu de dés rapporté d'Orient par les croisés, puis le coup malheureux à ce jeu, puis le hasard tout court. Rien dans l'étymologie ne parle de probabilité : seulement d'un objet à six faces.",
 ex:"Parler du hasard des marchés, c'est encore parler du jeu de dés d'un croisé."},

{id:"trivial", mot:"trivial", nat:"adjectif", reg:"courant",
 def:"Banal au point d'être sans intérêt ; en mathématiques, un cas évident. Au sens ancien et plus fort : vulgaire.",
 hist:"Du latin <i>trivium</i>, le carrefour où se rencontrent trois voies : ce qui se dit au coin de la rue. Le <i>trivium</i> était aussi le premier cycle des arts libéraux — grammaire, rhétorique, dialectique — réputé moins noble que le <i>quadrivium</i> qui suivait. Le mot porte donc deux mépris superposés, celui de la rue et celui de l'école.",
 ex:"Le cas trivial est traité en annexe ; c'est l'autre qui a coûté trois semaines."},

{id:"litote", mot:"litote", nat:"nom f.", reg:"soutenu",
 def:"Dire moins pour faire entendre plus. Le contraire exact de l'hyperbole.",
 hist:"Du grec <i>litotês</i>, « simplicité, maigreur », formé sur <i>litos</i>, simple, sans apprêt. L'exemple d'école est de Corneille, dans <i>Le Cid</i> : Chimène dit à Rodrigue « Va, je ne te hais point » — et c'est une déclaration d'amour. La force de la figure tient à ce qu'elle laisse l'interlocuteur faire le travail.",
 ex:"« Ce n'est pas inintéressant » est une litote ou une insulte, selon le ton."},

{id:"hypotheque", mot:"hypothèque", nat:"nom f.", reg:"courant",
 def:"Une garantie réelle : un bien reste chez son propriétaire, mais répond de sa dette.",
 hist:"Du grec <i>hupothêkê</i>, « ce qu'on place dessous », le gage. Dans l'Attique classique, on plantait sur le champ grevé une borne de pierre, l'<i>horos</i>, portant le nom du créancier et le montant dû : la dette était gravée sur le terrain, à la vue de tous. L'hypothèque moderne a remplacé la pierre par un registre, l'idée est identique.",
 ex:"Lever l'hypothèque avant la cession, sinon l'acheteur achète aussi la borne."},

{id:"contempler", mot:"contempler", nat:"verbe", reg:"courant",
 def:"Regarder longuement, avec attention et sans but pratique.",
 hist:"Du latin <i>contemplari</i>, formé sur <i>templum</i> — non pas l'édifice, mais le carré de ciel que l'augure délimitait de son bâton pour y observer le vol des oiseaux. Contempler, c'est à l'origine découper un morceau de ciel et ne plus en détacher les yeux. Le temple de pierre est venu après, comme le lieu où l'on faisait cela.",
 ex:"Deux heures à contempler un modèle dont les hypothèses étaient fausses dès l'onglet 1."},

{id:"nepotisme", mot:"népotisme", nat:"nom m.", reg:"courant",
 def:"Le fait de distribuer places et faveurs à ses proches.",
 hist:"De l'italien <i>nepotismo</i>, du latin <i>nepos</i>, le neveu ou le petit-fils. Aux XV<sup>e</sup> et XVI<sup>e</sup> siècles, les papes dotaient richement leurs « neveux » — le terme couvrant parfois des fils qu'un homme d'Église ne pouvait pas nommer autrement. Innocent XII finit par interdire la pratique par une bulle de 1692. Le mot est resté, les faits aussi.",
 ex:"Le népotisme se reconnaît moins au recrutement qu'à la vitesse des promotions."},

{id:"avatar", mot:"avatar", nat:"nom m.", reg:"courant",
 def:"Une incarnation, une forme nouvelle prise par quelqu'un ou quelque chose. Au sens critiqué mais installé : une mésaventure.",
 hist:"Du sanskrit <i>avatāra</i>, « descente » : la venue d'un dieu dans le monde, en particulier les dix descentes de Vishnou. Le français l'emprunte au XVIII<sup>e</sup> siècle pour les métamorphoses, puis glisse vers « péripétie » au XIX<sup>e</sup> — glissement que les dictionnaires signalent encore comme abusif. L'informatique l'a ramené près du sens premier : une incarnation choisie.",
 ex:"« Les avatars du dossier » dit, à l'origine, que le dossier s'est réincarné."},

{id:"echecetmat", mot:"échec et mat", nat:"locution", reg:"courant",
 def:"La position qui met fin à la partie : le roi est attaqué et ne dispose d'aucune parade.",
 hist:"Du persan <i>shāh māt</i>. <i>Shāh</i> est le roi — il a donné <b>échec</b>, puis par le jeu le sens d'<b>échec</b> comme revers. <i>Māt</i> signifie « démuni, sans ressource » ; la traduction courante « le roi est mort » est séduisante mais contestée, le sens serait plutôt « le roi est pris au piège ». Le vocabulaire de la défaite en français vient donc d'un jeu de plateau.",
 ex:"Un échec professionnel et un échec aux échecs portent le même nom pour une raison."},

{id:"banal", mot:"banal", nat:"adjectif", reg:"courant",
 def:"Commun au point d'être sans relief.",
 hist:"Du <b>ban</b> seigneurial, le pouvoir de commander. Le four, le moulin et le pressoir <i>banaux</i> étaient ceux que le seigneur mettait à la disposition de tous — et dont il imposait l'usage, moyennant redevance. De « à l'usage de tous » à « quelconque », il n'a fallu que quelques siècles. Le même ban a donné <b>bannir</b> et <b>abandonner</b>, qui est proprement laisser une chose à la merci du ban.",
 ex:"Une thèse banale, au sens propre : tout le monde s'en sert et personne ne la possède."},

{id:"captieux", mot:"captieux", nat:"adjectif", reg:"littéraire",
 def:"Qui cherche à prendre au piège sous une apparence de justesse. Se dit d'une question, d'un raisonnement.",
 hist:"Du latin <i>captiosus</i>, de <i>capere</i>, « prendre, saisir ». Même famille que <b>captif</b>, <b>capture</b> et <b>captiver</b>. La nuance par rapport à <b>spécieux</b> est nette : le spécieux a l'air vrai, le captieux est construit pour vous attraper. L'un trompe, l'autre tend un collet.",
 ex:"Une question captieuse en entretien : « Vous préférez le conseil ou la finance ? »"},

{id:"nonobstant", mot:"nonobstant", nat:"préposition", reg:"juridique",
 def:"Sans que cela y fasse obstacle, malgré. Vit presque uniquement dans les contrats.",
 hist:"Du latin <i>non obstante</i>, ablatif absolu : « cela ne faisant pas obstacle ». La clause <i>nonobstant toute stipulation contraire</i> est l'un des rares endroits où le français courant conserve une construction grammaticale latine complète. Ailleurs, le mot est mort depuis deux siècles ; dans un pacte d'actionnaires, il travaille encore.",
 ex:"Nonobstant l'article 7, le fondateur conserve son droit de veto — et tout le reste du pacte devient décoratif."},

{id:"considerer", mot:"considérer", nat:"verbe", reg:"courant",
 def:"Examiner attentivement, tenir compte de.",
 hist:"Du latin <i>considerare</i>, qu'on explique par <i>sidus, sideris</i>, l'astre : observer les constellations. Son symétrique est <i>desiderare</i>, qui a donné <b>désirer</b> — cesser de voir l'astre, en regretter l'absence. Examiner et désirer seraient donc deux manières de lever les yeux : l'une vers ce qui est là, l'autre vers ce qui n'y est plus.",
 ex:"Considérer une offre et la désirer sont deux opérations distinctes, même en astronomie."},

{id:"vandalisme", mot:"vandalisme", nat:"nom m.", reg:"courant",
 def:"La destruction gratuite de biens, en particulier d'œuvres et de monuments.",
 hist:"Mot forgé par l'<b>abbé Grégoire</b> en 1794, dans ses rapports à la Convention sur les destructions révolutionnaires : il lui fallait un nom pour ce qu'il voulait faire cesser. Il l'emprunte aux <b>Vandales</b>, qui pillèrent Rome en 455 — réputation largement construite après coup, leur sac ayant été moins brutal que celui des Goths quarante-cinq ans plus tôt.",
 ex:"Le mot a été inventé pour accuser une révolution, par quelqu'un qui en était."},

{id:"cauteleux", mot:"cauteleux", nat:"adjectif", reg:"littéraire",
 def:"Prudent par ruse ; d'une méfiance hypocrite.",
 hist:"Du latin <i>cautela</i>, « précaution », formé sur <i>cavere</i>, « prendre garde ». La même racine a donné <b>caution</b>, <b>précaution</b> et le <i>caveat</i> des juristes anglo-saxons. La garantie bancaire et l'homme faux portent donc le même ancêtre : dans les deux cas, quelqu'un se protège.",
 ex:"Un silence cauteleux en comité, qui n'engage à rien et permet tout."},

{id:"douane", mot:"douane", nat:"nom f.", reg:"courant",
 def:"L'administration qui taxe et contrôle les marchandises aux frontières.",
 hist:"De l'arabe <i>dīwān</i>, le registre, puis le bureau où l'on tient les registres, arrivé par l'italien <i>dogana</i>. Le même <i>dīwān</i> a donné <b>divan</b> : le registre, puis la salle du conseil où l'on s'asseyait, puis le long siège qui en faisait le tour. La douane et le canapé du salon sont le même mot.",
 ex:"Le même mot arabe pour le poste de frontière et pour le meuble où l'on s'allonge."},

{id:"metier", mot:"métier", nat:"nom m.", reg:"courant",
 def:"L'occupation dont on vit, et le savoir-faire qu'elle suppose.",
 hist:"Du latin <i>ministerium</i>, « le service, la fonction de serviteur » — le même mot qui a donné <b>ministère</b>. Le métier est la forme passée par la bouche, le ministère la forme reprise par les clercs. Certains y voient aussi l'influence de <i>mysterium</i>, le mystère, par les corporations qui gardaient leurs secrets : l'hypothèse est discutée, mais elle explique bien l'anglais <i>mystery play</i>, la pièce jouée par un corps de métier.",
 ex:"Un ministre et un maçon exercent, étymologiquement, le même genre de chose."},

{id:"panegyrique", mot:"panégyrique", nat:"nom m.", reg:"soutenu",
 def:"Un éloge public et appuyé. Souvent employé avec ironie : un éloge trop complet pour être honnête.",
 hist:"Du grec <i>panêguris</i>, l'assemblée de tout un peuple (<i>pan</i>, tout, et la racine d'<i>agora</i>). Le panégyrique était le discours prononcé devant cette assemblée lors des grandes fêtes — par construction, un discours destiné à plaire à tout le monde. C'est l'origine du soupçon qui pèse encore sur le mot.",
 ex:"Le mémo de cession tenait du panégyrique : trente pages sans un seul risque."},

{id:"caduc", mot:"caduc", nat:"adjectif", reg:"juridique",
 def:"Qui a cessé d'être valable, qui est tombé de lui-même — sans avoir été annulé par personne.",
 hist:"Du latin <i>caducus</i>, « qui tombe », de <i>cadere</i>, tomber. D'où les feuilles <b>caduques</b>, les dents de lait, et la clause caduque. Même famille que <b>cas</b> (ce qui tombe), <b>occasion</b>, <b>échoir</b> et <b>déchéance</b>. La nuance juridique est précise : un acte nul n'a jamais valu, un acte caduc a valu puis est tombé.",
 ex:"L'offre est devenue caduque à minuit : personne ne l'a retirée, elle est tombée."},

{id:"enthousiasme", mot:"enthousiasme", nat:"nom m.", reg:"courant",
 def:"Une exaltation joyeuse, un élan qui emporte la raison avec lui.",
 hist:"Du grec <i>enthousiasmos</i>, formé sur <i>entheos</i> : <i>en</i>, dedans, et <i>theos</i>, le dieu. L'enthousiaste est l'homme habité par un dieu — c'était l'état de la Pythie, pas une qualité de caractère. Le mot fut longtemps péjoratif en français : au XVII<sup>e</sup> siècle, traiter quelqu'un d'enthousiaste, c'était l'accuser de fanatisme.",
 ex:"L'enthousiasme du vendeur, au sens grec : quelque chose parle à travers lui."},

{id:"silhouette", mot:"silhouette", nat:"nom f.", reg:"courant",
 def:"Le contour d'une forme, réduit à sa ligne extérieure.",
 hist:"D'<b>Étienne de Silhouette</b>, contrôleur général des finances en 1759. Ses économies et ses impôts sur les signes extérieurs de richesse le rendirent si impopulaire qu'on appela « à la silhouette » tout ce qui était réduit au strict nécessaire — dont ces portraits de profil découpés dans du papier noir, qui coûtaient presque rien. Il resta en poste environ huit mois.",
 ex:"Un ministre des Finances dont il ne reste que le contour : le mot lui va bien."},

{id:"fallacieux", mot:"fallacieux", nat:"adjectif", reg:"soutenu",
 def:"Qui est fait pour tromper, sous une apparence de vérité.",
 hist:"Du latin <i>fallax</i>, de <i>fallere</i>, « tromper, échapper à ». La racine est partout en français : <b>faillir</b>, <b>faute</b>, <b>défaut</b>, <b>faillite</b> — et <b>falloir</b>, qui voulait d'abord dire « manquer » (il s'en faut de peu). L'anglais <i>fallacy</i>, le sophisme des logiciens, vient du même endroit.",
 ex:"L'argument n'est pas faux, il est fallacieux : c'est une différence d'intention."},

{id:"magasin", mot:"magasin", nat:"nom m.", reg:"courant",
 def:"Le lieu où l'on entrepose, et par extension la boutique.",
 hist:"De l'arabe <i>makhzan</i>, l'entrepôt, pluriel <i>makhāzin</i>, arrivé par l'italien <i>magazzino</i>. Le même mot a donné <b>magazine</b> — un périodique étant conçu comme un entrepôt d'articles variés — et le <b>chargeur</b> d'une arme, qui stocke les cartouches. Trois objets sans rapport, un seul entrepôt arabe.",
 ex:"Le magasin, le magazine et le chargeur : trois formes d'un même mot pour « réserve »."},

{id:"otage", mot:"otage", nat:"nom m.", reg:"courant",
 def:"Une personne retenue pour garantir l'exécution d'un engagement.",
 hist:"De <b>hôte</b>, du latin <i>hospes</i>. Dans les traités du Moyen Âge, on laissait au vainqueur des parents ou des seigneurs qu'il logeait — honorablement — tant que les clauses n'étaient pas exécutées : un otage était d'abord un invité contraint. Et <i>hospes</i> lui-même désigne à la fois celui qui reçoit et celui qui est reçu : le français n'a jamais levé l'ambiguïté de « hôte ».",
 ex:"La clause de earn-out prend le fondateur en otage, au sens médiéval : il reste logé chez l'acheteur."},

{id:"philippique", mot:"philippique", nat:"nom f.", reg:"littéraire",
 def:"Un discours violent contre quelqu'un. Un réquisitoire.",
 hist:"Des <i>Philippiques</i> de Démosthène, série de discours par lesquels il tenta d'alerter Athènes contre <b>Philippe II de Macédoine</b> — sans succès. Cicéron donna le même titre à ses discours contre Marc Antoine ; celui-ci, une fois au pouvoir, le fit assassiner en 43 av. J.-C. et exposer les mains et la tête sur la tribune du forum. Le mot garde ce prix.",
 ex:"Sa philippique contre le comité d'investissement était juste, et lui a coûté le dossier."},

{id:"forclusion", mot:"forclusion", nat:"nom f.", reg:"juridique",
 def:"La perte d'un droit parce que le délai pour l'exercer a expiré.",
 hist:"De l'ancien verbe <b>forclore</b> : <i>fors</i>, dehors (du latin <i>foris</i>, la porte), et <i>clore</i>, fermer. Littéralement, être fermé dehors. Même <i>fors</i> que dans « tout est perdu fors l'honneur » et dans <b>forain</b>, le marchand venu du dehors. La forclusion ne discute pas le fond du droit : elle constate que la porte est close.",
 ex:"Le recours est forclos : le fond n'a jamais été examiné, et ne le sera pas."},

{id:"nostalgie", mot:"nostalgie", nat:"nom f.", reg:"courant",
 def:"Le regret d'un lieu, d'un temps ou d'un état révolu.",
 hist:"Mot forgé en 1688 par <b>Johannes Hofer</b>, étudiant en médecine à Bâle, pour décrire une maladie observée chez les mercenaires suisses loin de leurs montagnes : <i>nostos</i>, le retour, et <i>algos</i>, la douleur. C'était un diagnostic clinique, avec symptômes et mortalité. Il a fallu deux siècles pour qu'il devienne un sentiment littéraire.",
 ex:"La nostalgie a été inventée comme pathologie militaire, avec un taux de mortalité."},

{id:"boycott", mot:"boycott", nat:"nom m.", reg:"courant",
 def:"Le refus organisé et collectif d'avoir affaire à quelqu'un.",
 hist:"De <b>Charles Boycott</b>, régisseur d'un grand domaine dans le comté de Mayo. En 1880, après qu'il eut refusé une baisse des fermages, la Ligue agraire irlandaise organisa contre lui le vide complet : plus un ouvrier, plus un commerçant, plus un facteur. Son nom était dans la presse britannique avant la fin de l'année, et dans le dictionnaire peu après.",
 ex:"Boycott n'a pas organisé le boycott : il l'a subi, ce que le mot a oublié."},

{id:"capharnaum", mot:"capharnaüm", nat:"nom m.", reg:"courant",
 def:"Un lieu encombré où règne le plus grand désordre.",
 hist:"De <b>Capharnaüm</b>, bourg de Galilée où Jésus enseignait. L'évangile de Marc décrit la foule entassée dans la maison, au point qu'on dut découvrir le toit pour y descendre un paralytique. Le sens de « bazar » est une invention française tardive, née de ce seul épisode d'encombrement — la ville elle-même n'avait aucune réputation de désordre.",
 ex:"Un capharnaüm de fichiers nommés final_v3_vraiment_final."},

{id:"avanie", mot:"avanie", nat:"nom f.", reg:"littéraire",
 def:"Un affront public, une humiliation infligée à quelqu'un devant témoins.",
 hist:"De l'italien <i>avania</i>, d'origine arabe, employé dans les échelles du Levant pour la taxe arbitraire ou la vexation qu'un fonctionnaire ottoman imposait aux marchands étrangers — le détail de l'étymologie reste discuté. Le mot a quitté la fiscalité pour la pure humiliation, mais il en garde le caractère : une avanie est subie sans recours.",
 ex:"L'avanie du refus annoncé devant tout l'étage, et non par courriel."},

{id:"loyal", mot:"loyal et légal", nat:"doublet", reg:"courant",
 def:"Deux mots pour une seule origine : <b>loyal</b>, fidèle à la parole donnée ; <b>légal</b>, conforme à la loi.",
 hist:"Les deux viennent du latin <i>legalis</i>, « relatif à la loi ». <i>Loyal</i> est la forme usée par les siècles de bouche française ; <i>légal</i> a été repris tel quel par les juristes au XIV<sup>e</sup> siècle. Le français a ainsi hérité deux fois du même mot, et en a fait deux idées que l'on peut aujourd'hui opposer — ce qui est légal sans être loyal, et l'inverse.",
 ex:"Le montage est légal. La question posée en comité était de savoir s'il était loyal."},

{id:"thuriferaire", mot:"thuriféraire", nat:"nom m.", reg:"littéraire",
 def:"Un flatteur zélé, qui encense publiquement et sans mesure.",
 hist:"Du latin <i>thurifer</i> : <i>thus, turis</i>, l'encens, et <i>ferre</i>, porter. C'est, au sens propre, le clerc qui porte l'encensoir dans une procession. Le mot est l'un des rares du français où la métaphore est restée transparente : le thuriféraire encense, littéralement, et se tient toujours un pas derrière.",
 ex:"Le fondateur et ses trois thuriféraires, qui n'ont contredit aucune des projections."},

{id:"concussion", mot:"concussion", nat:"nom f.", reg:"juridique",
 def:"Le fait, pour une personne dépositaire de l'autorité publique, de percevoir une somme qu'elle sait ne pas être due.",
 hist:"Du latin <i>concussio</i>, « secousse violente », de <i>concutere</i>, secouer. L'image est celle du fonctionnaire qui secoue l'administré jusqu'à ce que l'argent tombe. Le droit pénal français a conservé le mot et l'infraction. À distinguer de la corruption : le concussionnaire n'est acheté par personne, il prélève.",
 ex:"La concussion ne suppose aucun corrupteur : c'est un impôt privé levé par un agent public."},

{id:"malotru", mot:"malotru", nat:"nom m. et adj.", reg:"courant",
 def:"Un individu grossier, sans manières.",
 hist:"Du latin populaire <i>male astrucus</i>, « né sous un mauvais astre ». Le mot a d'abord désigné le malheureux, l'infortuné, avant de glisser vers le mal élevé — la langue ayant fini par confondre mauvaise fortune et mauvaise éducation. Même famille astrologique que <b>désastre</b> et <b>influence</b>.",
 ex:"Traiter quelqu'un de malotru, c'était à l'origine le plaindre."},

{id:"limoger", mot:"limoger", nat:"verbe", reg:"courant",
 def:"Destituer quelqu'un de ses fonctions, en général avec éclat.",
 hist:"De <b>Limoges</b>. Pendant les premiers mois de 1914-1915, Joffre écarta un grand nombre de généraux jugés défaillants ; beaucoup furent affectés à des commandements territoriaux à l'arrière, dont la 12<sup>e</sup> région militaire, qui avait son siège à Limoges. Le mot est né dans l'argot de l'état-major et a survécu à la guerre.",
 ex:"On ne le licencie pas, on le limoge : il garde un titre et perd le téléphone."},

{id:"prevarication", mot:"prévarication", nat:"nom f.", reg:"juridique",
 def:"Le manquement grave aux devoirs de sa charge, en particulier par trahison des intérêts qu'on devait défendre.",
 hist:"Du latin <i>praevaricari</i>, « marcher de travers », formé sur <i>varus</i>, les jambes tordues : à l'origine, le laboureur qui fait un sillon courbe. Le droit romain l'appliquait à l'avocat qui s'entendait en secret avec la partie adverse. L'image est restée exacte : la prévarication n'est pas l'inaction, c'est la déviation.",
 ex:"Le conseil n'a pas été négligent : il a prévariqué, ce qui suppose de savoir où était le sillon."},

{id:"casuistique", mot:"casuistique", nat:"nom f.", reg:"soutenu",
 def:"L'art de résoudre les cas de conscience en les examinant un par un. Péjorativement : l'art de trouver une exception à tout principe.",
 hist:"Du latin <i>casus</i>, le cas. C'était une discipline sérieuse de la théologie morale, née du besoin de confesseurs formés à juger des situations réelles. <b>Pascal</b> l'a détruite en dix-huit lettres : dans les <i>Provinciales</i> (1656-1657), il cite les casuistes jésuites mot pour mot et les laisse se condamner seuls. Le mot ne s'est jamais relevé.",
 ex:"La note juridique tourne à la casuistique : cinq pages pour que la clause ne s'applique à rien."},

{id:"controle", mot:"contrôle", nat:"nom m.", reg:"courant",
 def:"La vérification d'une chose par confrontation avec une référence. Et, par glissement de l'anglais, la maîtrise de cette chose.",
 hist:"Contraction de <b>contre-rôle</b> : le rôle était le registre enroulé où l'on inscrivait les actes, et le contre-rôle le second registre tenu en parallèle pour vérifier le premier. Tout le métier d'audit tient dans cette étymologie — contrôler, c'est comparer deux écritures. Le sens de « maîtrise » n'est pas français d'origine : il nous revient de l'anglais <i>control</i>, et c'est pourquoi « contrôle interne » et « prise de contrôle » n'ont presque rien en commun.",
 ex:"Contrôler, au sens propre, c'est tenir le second registre — pas tenir la barre."},

{id:"schibboleth", mot:"schibboleth", nat:"nom m.", reg:"littéraire",
 def:"Un signe de reconnaissance ; le détail qui trahit l'appartenance à un groupe ou l'en exclut.",
 hist:"Du Livre des Juges, chapitre 12. Après leur victoire, les Galaadites tiennent les gués du Jourdain et font dire à chaque fuyard le mot <i>shibboleth</i> (l'épi, ou le courant d'eau). Les Éphraïmites, dont le dialecte ignorait le son <i>ch</i>, prononçaient « sibboleth » — et étaient égorgés sur place. Le texte avance le chiffre de quarante-deux mille.",
 ex:"La prononciation de « EBITDA » comme schibboleth : on sait en trois syllabes qui a fait du M&A."},

{id:"bilan", mot:"bilan", nat:"nom m.", reg:"courant",
 def:"L'état d'un patrimoine à un instant donné : ce qu'on possède d'un côté, ce qu'on doit de l'autre.",
 hist:"De l'italien <i>bilancio</i>, du latin <i>bilanx</i> : <i>bi-</i>, deux, et <i>lanx</i>, le plateau de la balance. Le mot ne dit rien d'autre que « deux plateaux », et toute la comptabilité en partie double tient dans cette image née à Gênes et Venise. La même racine a donné <b>balance</b> et <b>balancer</b>.",
 ex:"Un bilan qui ne s'équilibre pas n'est pas un mauvais bilan : ce n'est pas un bilan."},

{id:"palinodie", mot:"palinodie", nat:"nom f.", reg:"littéraire",
 def:"Une rétractation publique ; le fait de soutenir le contraire de ce qu'on affirmait.",
 hist:"Du grec <i>palin</i>, de nouveau, et <i>ôdê</i>, le chant : le second chant qui retire le premier. Platon rapporte dans le <i>Phèdre</i> que le poète Stésichore, devenu aveugle pour avoir médit d'Hélène, recouvra la vue après avoir composé une palinodie. Même <i>palin</i> que dans <b>palimpseste</b> : dans les deux cas, on écrit par-dessus.",
 ex:"Trois palinodies en deux comités, et plus personne ne demandait son avis."},

{id:"budget", mot:"budget", nat:"nom m.", reg:"courant",
 def:"La prévision chiffrée des recettes et des dépenses.",
 hist:"Aller-retour rare : l'ancien français <b>bougette</b>, la petite bourse de cuir qu'on portait en voyage (diminutif de <i>bouge</i>, du latin <i>bulga</i>, mot d'origine gauloise), passe en anglais sous la forme <i>budget</i>. Le chancelier de l'Échiquier y portait ses comptes, et le mot désigna le sac, puis son contenu. Le français l'a réemprunté à l'anglais au XVIII<sup>e</sup> siècle sans le reconnaître.",
 ex:"Le budget est parti d'ici comme un sac et revenu d'Angleterre comme une prévision."},

{id:"sibyllin", mot:"sibyllin", nat:"adjectif", reg:"soutenu",
 def:"Volontairement obscur ; dont le sens se dérobe.",
 hist:"Des <b>Sibylles</b>, prophétesses de l'Antiquité dont les oracles étaient réputés ambigus. Rome conservait au Capitole les <i>Livres sibyllins</i>, qu'un collège de prêtres consultait dans les crises ; on n'y trouvait jamais d'instruction claire, ce qui laissait au Sénat le soin d'interpréter. L'ambiguïté n'était pas un défaut de l'oracle : c'était sa fonction politique.",
 ex:"Une réponse sibylline du maître de stage, dont on peut tirer un oui comme un non."},

{id:"sinistre", mot:"sinistre", nat:"nom m.", reg:"courant",
 def:"En assurance, l'événement dommageable qui déclenche la garantie. Au sens courant : un désastre.",
 hist:"Du latin <i>sinister</i>, « gauche ». Les Grecs tenaient le côté gauche pour défavorable dans la lecture des présages, et c'est ce sens que la langue a retenu — alors que les Romains, orientés autrement pour la prise des auspices, y voyaient plutôt un bon signe. Le vocabulaire technique de l'assurance repose donc sur une superstition grecque, et sur une main.",
 ex:"Déclarer un sinistre, c'est encore nommer le côté gauche du présage."},

{id:"epicurien", mot:"épicurien", nat:"nom et adj.", reg:"courant",
 def:"Dans l'usage : un jouisseur, un amateur de bonne chère. En philosophie : exactement l'inverse.",
 hist:"D'<b>Épicure</b> (341-270 av. J.-C.), qui vivait de pain, d'eau et parfois d'un peu de fromage, et enseignait que le plaisir est l'absence de trouble (<i>ataraxie</i>) et de douleur (<i>aponie</i>) — pas son accumulation. Le contresens est ancien : les stoïciens et les chrétiens avaient intérêt à faire de son Jardin un lieu de débauche, et ce portrait a tenu deux mille ans.",
 ex:"Se dire épicurien devant une carte des vins est, philosophiquement, un aveu d'ignorance."},

{id:"prebende", mot:"prébende", nat:"nom f.", reg:"littéraire",
 def:"Un revenu attaché à une fonction plus qu'à un travail ; une situation lucrative obtenue par faveur.",
 hist:"Du latin <i>praebenda</i>, « ce qui doit être fourni », de <i>praebere</i>, fournir. C'était le revenu versé au chanoine d'un chapitre, indépendamment de ce qu'il faisait. Le mot a un doublet populaire, <b>provende</b>, qui a fini par désigner la ration du bétail : la même chose fournie, selon qu'on la sert à un chanoine ou à un cheval.",
 ex:"Le poste d'administrateur tient de la prébende : deux réunions par an et des jetons de présence."},

{id:"preterition", mot:"prétérition", nat:"nom f.", reg:"soutenu",
 def:"La figure qui consiste à dire une chose en annonçant qu'on ne la dira pas.",
 hist:"Du latin <i>praeteritio</i>, de <i>praeterire</i>, « passer outre ». Cicéron en a fait un instrument de procès : <i>je ne parlerai pas de ses dettes, je ne dirai rien de ses mœurs</i> — et tout est dit, sans que l'accusation ait à être prouvée. C'est la figure préférée des campagnes électorales, pour la même raison.",
 ex:"« Je ne reviendrai pas sur le retard du dernier dossier » : prétérition, et tout le monde y revient."},

{id:"emolument", mot:"émolument", nat:"nom m.", reg:"juridique",
 def:"La rétribution attachée à une charge ou à un office. S'emploie surtout au pluriel.",
 hist:"Du latin <i>emolumentum</i>, formé sur <i>emolere</i>, « moudre complètement » : à l'origine, ce que l'on payait au meunier pour la mouture du grain, ou ce que le meunier en retirait. Le mot est passé du salaire du meunier au profit en général, puis aux honoraires des officiers ministériels. Un notaire est donc payé, étymologiquement, pour avoir moulu.",
 ex:"Les émoluments du notaire, et deux mois pour une signature."},

{id:"beotien", mot:"béotien", nat:"nom et adj.", reg:"soutenu",
 def:"Un profane, un esprit lourd et sans culture dans un domaine donné.",
 hist:"De la <b>Béotie</b>, région voisine de l'Attique. Les Athéniens en avaient fait le pays des rustres — on accusait l'air épais de la plaine d'alourdir les esprits. La Béotie a pourtant produit Hésiode, Pindare et Plutarque, soit un poids littéraire supérieur à celui de bien des cités moqueuses. Le mépris de voisinage ne s'embarrasse pas des faits.",
 ex:"Béotien en peinture, et prêt à l'admettre, ce qui est déjà la moitié du chemin."},
{id:"akrasia", mot:"akrasia", nat:"nom féminin", reg:"philosophie",
 def:"L'état de celui qui agit contre son propre jugement : savoir ce qu'il faut faire, le vouloir, et faire autre chose.",
 hist:"Du grec <i>ἀκρασία</i>, « absence de pouvoir sur soi », de <i>a-</i> privatif et <i>kratos</i>, la force. Platon, dans le <b>Protagoras</b>, nie que la chose soit possible : personne ne fait le mal volontairement, l'apparente faiblesse n'est qu'une ignorance du meilleur. Aristote lui répond au livre VII de l'<b>Éthique à Nicomaque</b> en distinguant savoir et savoir disponible : l'incontinent possède la bonne règle mais ne l'a pas sous la main au moment d'agir. Donald Davidson a relancé le problème en 1970 — comment un agent peut-il choisir ce qu'il juge pire ?",
 ex:"Reporter la révision pour la quatrième fois n'est pas de la paresse, c'est un cas d'école d'akrasia."},

{id:"neurasthenie", mot:"neurasthénie", nat:"nom féminin", reg:"philosophie",
 def:"Épuisement nerveux : fatigue chronique, irritabilité, incapacité à soutenir un effort, sans lésion identifiée.",
 hist:"Forgé en 1869 par le médecin américain <b>George Miller Beard</b>, qui en fit la maladie de la modernité dans <i>American Nervousness</i> (1881) : le télégraphe, les horaires et la presse épuisaient un capital nerveux limité. Diagnostic mondain pendant un demi-siècle, il disparaît du DSM américain en 1980, survit dans la classification internationale des maladies et reste longtemps un diagnostic courant en Chine sous le nom de <i>shenjing shuairuo</i>. Un cas d'école de maladie dont l'existence dépend de la culture qui la nomme.",
 ex:"Il décrit un épuisement que son médecin aurait appelé neurasthénie en 1900 et burn-out aujourd'hui."},

{id:"ataraxie", mot:"ataraxie", nat:"nom féminin", reg:"philosophie",
 def:"Absence de trouble de l'âme : la tranquillité obtenue non par la satisfaction des désirs mais par leur extinction.",
 hist:"Du grec <i>ataraxia</i>, de <i>a-</i> privatif et <i>tarassein</i>, troubler. C'est la fin suprême pour deux écoles opposées : les <b>épicuriens</b> y parviennent en supprimant les craintes sans objet — celle des dieux, celle de la mort ; les <b>sceptiques</b> de Pyrrhon en suspendant tout jugement, puisque c'est l'opinion, non la chose, qui agite. Épicure l'associe à l'<b>aponie</b>, l'absence de douleur du corps : les deux réunies suffisent au plaisir, qu'il définit donc par la soustraction.",
 ex:"Une ataraxie de façade, qui tient jusqu'à ce que le téléphone sonne."},

{id:"hubris", mot:"hubris", nat:"nom féminin", reg:"philosophie",
 def:"La démesure de celui qui oublie sa condition : non l'orgueil intime, mais l'excès qui humilie autrui ou défie l'ordre.",
 hist:"Du grec <i>ὕβρις</i>. À Athènes ce n'était pas une métaphore morale mais un <b>délit poursuivable</b> : la <i>graphē hybreōs</i> visait l'outrage délibéré infligé à autrui pour le rabaisser. La tragédie en fait le ressort des chutes, avec <b>némésis</b> pour contrepartie — le châtiment qui rétablit la mesure. Le mot a été repris par la finance et le management pour désigner le dirigeant que ses succès rendent sourd.",
 ex:"L'hubris du troisième build-up, celui qu'on fait parce que les deux premiers ont marché."},

{id:"maieutique", mot:"maïeutique", nat:"nom féminin", reg:"philosophie",
 def:"L'art d'amener autrui à formuler lui-même ce qu'il savait sans le savoir, par le seul jeu des questions.",
 hist:"Du grec <i>maieutikē</i>, « art de l'accouchement ». Socrate file la métaphore dans le <b>Théétète</b> : il n'enseigne rien, il délivre — et la tradition rapporte que sa mère Phénarète était sage-femme. L'image a un revers qu'on oublie : la sage-femme vérifie aussi que l'enfant est viable, et Socrate reconnaît qu'une partie de son travail consiste à faire constater des fausses couches. En français, le mot désigne aussi, tout simplement, l'obstétrique.",
 ex:"Un entretien bien mené est maïeutique : le candidat s'entend dire ce qu'il n'avait pas prévu de dire."},

{id:"anamnese", mot:"anamnèse", nat:"nom féminin", reg:"philosophie",
 def:"Remémoration : chez Platon, la réminiscence d'un savoir que l'âme possédait avant de naître.",
 hist:"Du grec <i>anamnēsis</i>, rappel du souvenir. Dans le <b>Ménon</b>, Socrate fait démontrer un théorème à un jeune esclave qui n'a jamais appris la géométrie, et en conclut qu'apprendre est se souvenir. L'argument est le pivot de la théorie des Idées, et il reste l'un des rares arguments platoniciens construits comme une expérience. Le mot a deux autres vies : liturgique, pour le rappel du sacrifice, et médicale, où l'anamnèse est l'histoire du patient recueillie avant l'examen.",
 ex:"Il appelle intuition ce qui n'est qu'une anamnèse : il a lu la réponse il y a six mois."},

{id:"epoche", mot:"épochè", nat:"nom féminin", reg:"philosophie",
 def:"La suspension du jugement : ne pas conclure, délibérément, faute de raison décisive de pencher d'un côté.",
 hist:"Du grec <i>epochē</i>, arrêt, halte. Pour les sceptiques, c'est la conséquence de l'équivalence des arguments contraires, et le chemin vers l'ataraxie. <b>Husserl</b> lui donne un second sens au XX<sup>e</sup> siècle : la mise entre parenthèses de la question de l'existence du monde, pour décrire ce qui apparaît sans trancher sur ce qui est. Deux gestes différents sous un même mot — l'un renonce à savoir, l'autre diffère la question pour mieux voir.",
 ex:"Sur ce dossier, une épochè assumée vaut mieux qu'une conviction empruntée au dernier qui a parlé."},

{id:"phronesis", mot:"phronèsis", nat:"nom féminin", reg:"philosophie",
 def:"La sagesse pratique : la capacité de juger ce qu'il convient de faire ici, dans ce cas-ci, qu'aucune règle ne donne d'avance.",
 hist:"Du grec <i>φρόνησις</i>, traduit en latin par <i>prudentia</i>. Aristote, au livre VI de l'<b>Éthique à Nicomaque</b>, la distingue soigneusement de la <i>sophia</i>, qui porte sur les choses nécessaires et invariables, et de la <i>technē</i>, qui sait fabriquer. La phronèsis porte sur le contingent, ne s'enseigne pas, et s'acquiert par l'expérience — ce qui explique qu'Aristote la refuse aux jeunes gens, même brillants. Gadamer l'a remise au centre pour penser le jugement là où le calcul ne suffit pas.",
 ex:"Le modèle donne le prix ; la phronèsis dit s'il faut faire l'offre."},

{id:"conatus", mot:"conatus", nat:"nom masculin", reg:"philosophie",
 def:"L'effort par lequel chaque chose tend à persévérer dans son être.",
 hist:"Du latin <i>conatus</i>, effort, de <i>conari</i>, s'efforcer. Présent chez Hobbes et Descartes, le terme devient central dans l'<b>Éthique</b> de Spinoza : toute chose, « autant qu'il est en elle », s'efforce de persévérer dans son existence, et cet effort constitue son essence actuelle. D'où une redéfinition du désir : il n'est pas manque mais puissance, et la vertu n'est rien d'autre que ce conatus bien compris. Nietzsche reprochera à Spinoza de s'être arrêté à la conservation là où il voyait de l'expansion.",
 ex:"Le conatus d'une organisation, c'est ce qui fait qu'un comité créé pour six mois existe encore dix ans après."},

{id:"qualia", mot:"qualia", nat:"nom masculin pluriel", reg:"philosophie",
 def:"Les propriétés qualitatives vécues d'une expérience : l'effet que ça fait, et qu'aucune description physique ne semble capturer.",
 hist:"Du latin <i>qualis</i>, « de quelle sorte ». Le terme est fixé dans ce sens par <b>C. I. Lewis</b> en 1929. Thomas Nagel en donne la formule canonique en 1974 — « quel effet cela fait-il d'être une chauve-souris ? » — et Chalmers en tire le <b>problème difficile</b> de la conscience : on peut expliquer toutes les fonctions cognitives et n'avoir toujours rien dit sur le vécu. Dennett tient au contraire le concept pour une illusion théorique, un reste de dualisme déguisé en donnée.",
 ex:"Le modèle prédit son comportement sans rien dire de ses qualia, et c'est exactement l'objection."},

{id:"supererogatoire", mot:"surérogatoire", nat:"adjectif", reg:"philosophie",
 def:"Qui est bon sans être dû : l'acte qu'on loue de l'avoir fait, sans pouvoir reprocher de ne pas le faire.",
 hist:"Du latin <i>supererogare</i>, « dépenser au-delà », verbe tiré de la parabole du bon Samaritain dans la Vulgate. La théologie catholique en avait fait les <b>œuvres de surérogation</b>, excédant le précepte et constituant un mérite — ce que la Réforme a rejeté avec force. Le concept rentre en philosophie morale par un article de <b>J. O. Urmson</b> en 1958, « Saints and Heroes », qui reproche aux théories reçues de ne connaître que l'obligatoire, le permis et l'interdit, sans place pour l'héroïsme.",
 ex:"Relire le mémoire d'un camarade un dimanche soir est surérogatoire : méritoire, et nullement exigible."},

{id:"acedie", mot:"acédie", nat:"nom féminin", reg:"philosophie",
 def:"Le dégoût de ce qu'on a pourtant choisi : une torpeur sans tristesse franche, qui vide l'effort de son sens.",
 hist:"Du grec <i>akēdia</i>, « absence de soin ». <b>Évagre le Pontique</b> la place parmi les huit pensées mauvaises des moines et la surnomme le <b>démon de midi</b>, d'après un verset des Psaumes : elle frappe à l'heure où la journée n'avance plus, pousse à regarder par la fenêtre et à trouver sa cellule insupportable. Cassien la transmet à l'Occident, où elle finit absorbée dans la paresse — une perte, car l'acédie n'a rien de l'oisiveté : c'est l'activité devenue indifférente.",
 ex:"Ce n'est pas une démotivation, c'est une acédie : il continue d'ouvrir le fichier chaque matin."},

{id:"aufhebung", mot:"Aufhebung", nat:"nom féminin", reg:"philosophie",
 def:"Chez Hegel, l'opération qui supprime une contradiction, en conserve le contenu et l'élève à un niveau supérieur — les trois sens à la fois.",
 hist:"De l'allemand <i>aufheben</i>, qui signifie en langue courante aussi bien « abolir » que « conserver » et « soulever ». Hegel exploite cette ambiguïté comme une preuve que la langue pense : le dépassement n'anéantit pas ce qu'il dépasse, il l'intègre comme moment. Les traducteurs français ont tout essayé — <b>suppression</b>, <b>dépassement</b>, <b>sursumption</b>, et la <b>relève</b> proposée par Derrida — sans jamais rendre les trois sens ensemble.",
 ex:"Ni l'un ni l'autre des deux modèles : une Aufhebung, s'il faut être prétentieux, ou un compromis, s'il faut être clair."},

{id:"dasein", mot:"Dasein", nat:"nom masculin", reg:"philosophie",
 def:"Chez Heidegger, l'étant que nous sommes, caractérisé par le fait que son propre être lui est en question.",
 hist:"De l'allemand <i>Dasein</i>, qui veut dire simplement « existence » dans la langue ordinaire, et que Heidegger relit littéralement : <i>da-sein</i>, être-le-là. <b>Être et Temps</b> (1927) refuse de partir de la conscience ou du sujet, parce que ces notions supposent déjà un rapport théorique au monde ; le Dasein est d'abord engagé dans des occupations, et c'est la panne, l'outil cassé, qui lui fait apparaître le monde comme tel.",
 ex:"On traduit parfois le Dasein par « être-là », ce qui escamote le point : le là n'est pas un lieu où il se trouve, c'est sa manière d'être."},

{id:"weltanschauung", mot:"Weltanschauung", nat:"nom féminin", reg:"philosophie",
 def:"Vision du monde : l'ensemble cohérent de présupposés à partir desquels quelqu'un interprète tout le reste, et qu'il ne discute pas.",
 hist:"Mot allemand composé de <i>Welt</i>, le monde, et <i>Anschauung</i>, l'intuition ou la vue. Il apparaît chez Kant dans un sens littéral de perception sensible du monde ; c'est au XIX<sup>e</sup> siècle qu'il prend son sens moderne, et <b>Dilthey</b> en fait un concept central en soutenant que les systèmes philosophiques sont l'expression de visions du monde irréductibles les unes aux autres. D'où une difficulté qui ne l'a jamais quitté : si tout est Weltanschauung, la thèse elle-même en est une.",
 ex:"Vous ne divergez pas sur le taux d'actualisation, vous divergez de Weltanschauung — l'un pense que le risque se mesure, l'autre non."},

{id:"solipsisme", mot:"solipsisme", nat:"nom masculin", reg:"philosophie",
 def:"La thèse selon laquelle seul mon esprit existe avec certitude, le reste n'étant qu'un contenu de mes représentations.",
 hist:"Du latin <i>solus ipse</i>, « moi seul ». Personne ne l'a jamais vraiment soutenu, et c'est tout son intérêt : c'est une position <b>irréfutable et inhabitable</b>, qui sert de borne aux théories de la connaissance. Toute philosophie partant du sujet doit expliquer comment elle en sort. Wittgenstein en fait le point aveugle du <i>Tractatus</i>, puis construit dans les <b>Recherches</b> un argument contre la possibilité d'un langage privé — une langue que je serais seul à comprendre ne serait pas une langue.",
 ex:"Un solipsisme de salle de marché : le marché n'existe que dans la mesure où il confirme sa position."},

{id:"eudemonisme", mot:"eudémonisme", nat:"nom masculin", reg:"philosophie",
 def:"Doctrine qui fait du bonheur, entendu comme vie accomplie, la fin de l'action morale.",
 hist:"Du grec <i>eudaimonia</i>, littéralement « avoir un bon démon », un bon génie tutélaire. La traduction par « bonheur » est la source d'un malentendu tenace : chez Aristote il ne s'agit pas d'un état agréable mais d'une <b>activité</b>, l'exercice accompli de ce qui nous est propre sur une vie entière — raison pour laquelle on ne peut juger personne heureux avant la fin. Les traducteurs anglais préfèrent désormais <i>flourishing</i>, et la distinction oppose l'eudémonisme à l'<b>hédonisme</b>, qui ne mesure que le plaisir éprouvé.",
 ex:"Un poste bien payé qui n'exerce rien de ce qu'il sait faire : un problème eudémoniste, pas financier."},

{id:"deontologie", mot:"déontologie", nat:"nom féminin", reg:"philosophie",
 def:"Morale du devoir : ce qui rend un acte juste tient à sa conformité à une règle, non à ses conséquences.",
 hist:"Du grec <i>to deon</i>, ce qui convient, ce qui est dû. Ironie de l'histoire des mots : le terme a été forgé par <b>Bentham</b>, le père de l'utilitarisme, dans un ouvrage posthume de 1834 — et dans un sens tout autre. C'est C. D. Broad qui fixe en 1930 l'opposition devenue standard entre théories <b>déontologiques</b> et <b>téléologiques</b>. En français, le mot a pris en outre un sens professionnel que l'anglais ne connaît pas : la déontologie est le code de conduite d'un métier.",
 ex:"L'objection est déontologique : le résultat serait meilleur, et le moyen reste exclu."},

{id:"hermeneutique", mot:"herméneutique", nat:"nom féminin", reg:"philosophie",
 def:"La théorie de l'interprétation : non la recherche du sens caché, mais l'étude des conditions qui rendent la compréhension possible.",
 hist:"Du grec <i>hermēneuein</i>, interpréter, traduire — que la tradition rapproche d'<b>Hermès</b>, messager des dieux, rapprochement que les linguistes tiennent pour incertain. D'abord technique d'exégèse des textes sacrés et juridiques, elle devient philosophie générale avec Schleiermacher, puis Dilthey, qui l'oppose à l'explication des sciences de la nature. <b>Gadamer</b> en tire en 1960 une thèse dérangeante : il n'y a pas de lecture sans préjugés, et c'est la tradition même qui rend la compréhension possible.",
 ex:"Un désaccord herméneutique : vous lisez le même contrat et vous n'y voyez pas la même obligation."},

{id:"enthymeme", mot:"enthymème", nat:"nom masculin", reg:"philosophie",
 def:"Un raisonnement dont une prémisse reste tacite, parce que l'auditeur est censé la fournir lui-même.",
 hist:"Du grec <i>enthymēma</i>, de <i>en thymō</i>, « dans l'esprit ». Aristote en fait, dans la <b>Rhétorique</b>, le syllogisme propre au discours public : il part du probable et laisse à l'auditoire le soin de combler le maillon manquant, ce qui le rend bien plus persuasif qu'une démonstration complète — on adhère mieux à ce qu'on a soi-même ajouté. C'est aussi pourquoi c'est l'outil favori de la mauvaise foi : la prémisse qu'on ne dit pas est celle qu'on n'aura pas à défendre.",
 ex:"« Il a fait HEC, il saura gérer l'équipe » est un enthymème ; la prémisse implicite est fausse."},

{id:"theodicee", mot:"théodicée", nat:"nom féminin", reg:"philosophie",
 def:"La justification de Dieu : l'entreprise consistant à montrer que l'existence du mal est compatible avec celle d'un Dieu bon et tout-puissant.",
 hist:"Mot fabriqué par <b>Leibniz</b> pour le titre de ses <i>Essais de théodicée</i> (1710), sur <i>theos</i>, Dieu, et <i>dikē</i>, la justice : il s'agit littéralement d'un procès où Dieu est défendu. La thèse — ce monde est le meilleur possible, le mal y étant la condition d'un bien supérieur — a été raillée par Voltaire après le tremblement de terre de Lisbonne. <b>Kant</b> a écrit en 1791 un texte sur l'échec de toutes les théodicées philosophiques, qui reste la critique la plus sèche du genre.",
 ex:"Chaque restructuration produit sa théodicée interne : le mal était nécessaire, et le plan était bon."},

{id:"apophatique", mot:"apophatique", nat:"adjectif", reg:"philosophie",
 def:"Qui procède par négations : qui dit ce que son objet n'est pas, faute de pouvoir dire ce qu'il est.",
 hist:"Du grec <i>apophasis</i>, négation. La <b>théologie négative</b>, dont le <i>Pseudo-Denys l'Aréopagite</i> est la source principale, soutient qu'aucun prédicat tiré du créé ne convient à Dieu : il n'est ni bon ni sage au sens où nous l'entendons, et le mieux qu'on puisse en dire est une suite de refus. Maïmonide tient la même position dans le judaïsme. L'opposé est la voie <b>cataphatique</b>, par affirmations — et la difficulté de l'apophatisme est de savoir ce qui reste quand on a tout retiré.",
 ex:"Sa description du poste est purement apophatique : ni du conseil, ni de l'audit, ni vraiment de l'investissement."},

{id:"paralogisme", mot:"paralogisme", nat:"nom masculin", reg:"philosophie",
 def:"Un raisonnement faux commis de bonne foi — par opposition au sophisme, qui trompe à dessein.",
 hist:"Du grec <i>paralogismos</i>, de <i>para-</i>, à côté, et <i>logos</i>, le raisonnement. La distinction ne porte pas sur la logique, identique dans les deux cas, mais sur l'<b>intention</b> : seul l'auteur sait de quel côté il est, ce qui rend l'accusation de sophisme toujours risquée. Kant donne au mot un sens technique en appelant <b>paralogismes de la raison pure</b> les illusions par lesquelles on croit démontrer l'existence de l'âme comme substance.",
 ex:"Un paralogisme, probablement : il a confondu la corrélation et la cause sans chercher à tromper personne."},

{id:"apodictique", mot:"apodictique", nat:"adjectif", reg:"philosophie",
 def:"Qui est nécessairement vrai, et dont on peut établir qu'il ne pouvait pas être faux.",
 hist:"Du grec <i>apodeixis</i>, démonstration. Kant classe les jugements selon trois modalités : <b>problématique</b> (il est possible que), <b>assertorique</b> (il est de fait que), <b>apodictique</b> (il est nécessaire que) — seule la troisième porte sur ce qui ne peut pas être autrement. Le mot s'emploie aussi, par glissement, pour un ton : parler de façon apodictique, c'est énoncer comme nécessaire ce qui n'est que probable.",
 ex:"Un ton apodictique sur des hypothèses de croissance à cinq ans, ce qui est en soi un signal."},

{id:"noumenal", mot:"nouménal", nat:"adjectif", reg:"philosophie",
 def:"Qui relève de la chose telle qu'elle est en elle-même, indépendamment des conditions sous lesquelles nous pouvons la connaître.",
 hist:"Du grec <i>nooumenon</i>, « ce qui est pensé ». Kant oppose le <b>phénomène</b>, l'objet tel qu'il nous apparaît dans l'espace, le temps et les catégories, au <b>noumène</b>, la chose en soi, dont nous devons admettre l'existence sans pouvoir rien en connaître. Le statut de cette notion a occupé un siècle de discussions : une chose dont on affirme l'existence tout en déclarant inconnaissable est-elle encore un concept utile, ou la trace d'une question mal posée ?",
 ex:"Ce qui vaut vraiment l'entreprise reste nouménal ; ce qu'on observe est un prix."},

{id:"teleologie", mot:"téléologie", nat:"nom féminin", reg:"philosophie",
 def:"L'explication par la fin : rendre compte d'une chose par ce à quoi elle sert ou vers quoi elle tend.",
 hist:"Forgé par <b>Christian Wolff</b> en 1728, sur le grec <i>telos</i>, la fin, le but. Aristote en faisait l'une des quatre causes, et la science moderne l'a bannie de la physique : une pierre ne tombe pas pour rejoindre le sol. Elle reste indispensable en biologie, où l'on ne peut rien dire du cœur sans dire à quoi il sert, et c'est le darwinisme qui a montré comment une apparente finalité peut résulter d'un processus sans intention. En morale, les théories téléologiques jugent les actes par leurs résultats.",
 ex:"Une lecture téléologique de sa carrière : chaque étape prend l'air d'un plan, vue depuis l'arrivée."},

{id:"reification", mot:"réification", nat:"nom féminin", reg:"philosophie",
 def:"Le fait de traiter comme une chose ce qui est un rapport, un processus ou une abstraction.",
 hist:"Du latin <i>res</i>, la chose. Marx en décrit le mécanisme sans le mot, avec le fétichisme de la marchandise : un rapport social entre producteurs prend l'apparence d'une propriété des objets échangés. <b>Lukács</b> en fait en 1923 le concept central de son analyse du capitalisme, sous le terme allemand <i>Verdinglichung</i>. L'opération est aussi un vice de raisonnement courant : parler du marché, de l'économie ou de l'État comme de sujets qui veulent et décident.",
 ex:"« Le marché a sanctionné la publication » est une réification commode : quelques milliers d'ordres ont été passés."},
{id:"immanent", mot:"immanent", nat:"adjectif", reg:"philosophie",
 def:"Qui est contenu dans une chose et n'agit pas depuis l'extérieur — par opposition à transcendant.",
 hist:"Du latin <i>immanere</i>, « demeurer dans ». Le couple structure toute la métaphysique occidentale : le Dieu de la tradition est transcendant, celui de <b>Spinoza</b> est immanent, puisqu'il se confond avec la nature — ce qui lui valut d'être lu comme athée. Le mot sert aussi hors théologie : une justice immanente est celle que la situation produit d'elle-même, sans juge, et une critique immanente juge une doctrine par ses propres principes au lieu de lui en opposer d'autres.",
 ex:"Une critique immanente du modèle : on accepte ses hypothèses et on montre qu'il se contredit."},

{id:"hypostase", mot:"hypostase", nat:"nom féminin", reg:"philosophie",
 def:"Une réalité substantielle distincte ; par extension, l'opération qui transforme une abstraction en être autonome.",
 hist:"Du grec <i>hypostasis</i>, « ce qui se tient dessous », le support. Le mot a été l'enjeu des conciles des IV<sup>e</sup> et V<sup>e</sup> siècles : la Trinité est dite <b>une substance en trois hypostases</b>, et l'imprécision du vocabulaire grec et latin sur ce point a produit des schismes durables. En usage philosophique courant, hypostasier est un reproche — tenir pour une chose ce qui n'est qu'un concept, erreur proche de la réification.",
 ex:"Hypostasier « le consommateur » revient à prêter une volonté unique à soixante millions d'arbitrages."},

{id:"performatif", mot:"performatif", nat:"adjectif", reg:"philosophie",
 def:"Se dit d'un énoncé qui accomplit l'acte qu'il énonce au lieu de décrire un fait.",
 hist:"Concept introduit par <b>J. L. Austin</b> dans <i>Quand dire, c'est faire</i> (1962) : « je promets », « la séance est ouverte », « je vous déclare unis » ne sont ni vrais ni faux, ils réussissent ou échouent — et leur réussite dépend de conditions institutionnelles, que les anglophones appellent <i>felicity conditions</i>. Celui qui déclare la séance ouverte doit en avoir le pouvoir. Le mot s'est banalisé au sens vague d'« autoréalisateur », qui n'est pas celui d'Austin.",
 ex:"La signature est performative : elle ne constate pas l'engagement, elle le crée."},
{id:"agio", mot:"agio", nat:"nom masculin", reg:"métier",
 def:"L'écart de prix entre deux monnaies ou deux valeurs ; au pluriel, les frais et intérêts prélevés par une banque sur un découvert.",
 hist:"De l'italien <i>aggio</i>, « supplément », qui désignait la prime payée pour obtenir une monnaie contre une autre. Toute la langue de la banque est toscane : les changeurs florentins et vénitiens du XIV<sup>e</sup> siècle ont inventé les instruments et les mots en même temps, et le français les a repris tels quels trois siècles plus tard. L'<b>agiotage</b>, lui, a pris un sens péjoratif sous la Révolution : la spéculation sur les assignats.",
 ex:"Deux jours de découvert, et les <b>agios</b> mangent le bénéfice de l'opération."},

{id:"escompte", mot:"escompte", nat:"nom masculin", reg:"métier",
 def:"L'achat d'une créance avant son échéance, moyennant une décote ; par extension, la remise accordée pour un paiement anticipé.",
 hist:"De l'italien <i>sconto</i>, de <i>scontare</i>, « décompter ». L'opération est le fondement de la banque commerciale : acheter aujourd'hui, avec une retenue, un papier payable dans trois mois. Attention au faux ami — l'anglais <i>discount</i> traduit à la fois l'escompte et l'actualisation, et l'escompte <b>commercial</b> (remise) n'est pas l'escompte <b>d'effet</b> (achat de créance).",
 ex:"Deux pour cent d'<b>escompte</b> à dix jours, soit un taux annualisé bien plus élevé qu'il n'y paraît."},

{id:"aval", mot:"aval", nat:"nom masculin", reg:"juridique",
 def:"L'engagement par lequel un tiers garantit le paiement d'un effet de commerce ; par extension, l'approbation donnée à une décision.",
 hist:"De l'italien <i>avallo</i>, et au-delà l'origine est <b>discutée</b> : certains la rattachent à l'arabe <i>ḥawāla</i>, le transfert de dette, d'autres au latin <i>ad vallem</i>, « vers le bas », parce que la signature du garant se portait au bas de la lettre de change. Aucune des deux hypothèses n'est établie. Rien à voir, en tout cas, avec l'<i>aval</i> d'une rivière, qui vient bien de la vallée.",
 ex:"Le dirigeant a donné son <b>aval</b> personnel, ce qui change entièrement l'analyse du risque."},

{id:"banqueroute", mot:"banqueroute", nat:"nom féminin", reg:"juridique",
 def:"La faillite aggravée par des manœuvres frauduleuses — en droit français, un délit, et non un simple échec commercial.",
 hist:"De l'italien <i>banca rotta</i>, littéralement « banc rompu ». Le changeur insolvable était, dit la tradition, privé du banc sur lequel il tenait son comptoir — que l'on brisât réellement les bancs est <b>incertain</b>, mais l'expression est bien celle-là. La distinction juridique est essentielle : la <b>faillite</b> est un état, la <b>banqueroute</b> un comportement — détournement d'actif, comptabilité fictive, aggravation volontaire du passif.",
 ex:"Parler de <b>banqueroute</b> au lieu de faillite n'est pas une nuance de style, c'est une accusation pénale."},

{id:"faillite", mot:"faillite", nat:"nom féminin", reg:"juridique",
 def:"L'impossibilité d'honorer ses engagements ; en droit français moderne, la procédure se nomme redressement ou liquidation judiciaire.",
 hist:"De l'italien <i>fallita</i>, de <i>fallire</i>, du latin <i>fallere</i>, « tromper, faire défaut ». Le même radical a donné <b>faillir</b>, <b>faute</b>, <b>défaillir</b> et <b>infaillible</b> : la faute et la faillite sont étymologiquement un manquement, non un malheur. Le glissement de « tromper » à « manquer » s'est fait par le sens intermédiaire de « échapper à », que l'on entend encore dans « le cœur me faut ».",
 ex:"Deux exercices de pertes, puis la <b>faillite</b> — personne n'a été trompé, tout le monde avait les comptes."},

{id:"bourse", mot:"bourse", nat:"nom féminin", reg:"métier",
 def:"Le marché organisé où s'échangent les valeurs mobilières.",
 hist:"La bourse-sac vient du grec <i>byrsa</i>, le cuir. Pour la bourse-marché, la tradition l'attribue à la famille <b>Van der Beurze</b>, dont l'hôtel à Bruges servait de lieu de rencontre aux marchands, et dont les armes portaient trois bourses — coïncidence trop belle, et les historiens <b>débattent</b> de savoir laquelle des deux a nommé l'autre. L'anglais a préféré <i>exchange</i>, l'allemand a gardé <i>Börse</i>.",
 ex:"Introduite en <b>Bourse</b> au plus haut du cycle, ce qui explique l'essentiel de la suite."},

{id:"tontine", mot:"tontine", nat:"nom féminin", reg:"métier",
 def:"Un groupement où chacun verse une somme, le capital revenant aux survivants au fur et à mesure des décès.",
 hist:"De <b>Lorenzo Tonti</b>, banquier napolitain qui proposa le mécanisme à Mazarin vers 1653 pour financer l'État sans lever d'impôt : les rentes des défunts se redistribuaient aux vivants, ce qui rendait le placement d'autant plus attrayant qu'on se croyait robuste. Le mot survit en droit immobilier français — la clause de tontine, ou d'accroissement — et désigne par ailleurs en Afrique de l'Ouest des associations d'épargne rotative sans rapport avec la mortalité.",
 ex:"Acheter en <b>tontine</b> plutôt qu'en indivision, pour des raisons strictement successorales."},

{id:"lombard", mot:"lombard", nat:"adjectif et nom", reg:"métier",
 def:"Se dit d'un crédit garanti par le nantissement de titres ou de valeurs.",
 hist:"Des marchands de <b>Lombardie</b>, qui tenaient le prêt sur gage dans toute l'Europe médiévale, le droit canon interdisant l'intérêt aux chrétiens et la pratique s'accommodant d'exceptions bien placées. Ils ont laissé leur nom à <i>Lombard Street</i> à Londres, à la rue des Lombards à Paris, et au <b>mont-de-piété</b>, calque de l'italien <i>monte di pietà</i>, le « tas de charité ».",
 ex:"Un crédit <b>lombard</b> adossé au portefeuille, pour éviter de céder au mauvais moment."},

{id:"solde", mot:"solde", nat:"nom masculin et féminin", reg:"métier",
 def:"Au masculin, le reliquat d'un compte. Au féminin, la rémunération d'un militaire.",
 hist:"Les deux viennent du latin <i>solidus</i>, la pièce d'or du Bas-Empire, par deux chemins : la solde du soldat par l'italien <i>soldo</i>, la pièce, et le solde comptable par l'italien <i>saldo</i>, « ferme, arrêté ». Toute une famille en descend : le <b>sou</b>, le <b>soldat</b> — littéralement celui qu'on paie — et <b>solide</b>. Un soldat est donc, étymologiquement, un salarié.",
 ex:"Le <b>solde</b> de tout compte, puis plus rien à se dire."},

{id:"risque", mot:"risque", nat:"nom masculin", reg:"métier",
 def:"L'exposition à une perte dont la probabilité est connue ou estimable — à distinguer de l'incertitude, où elle ne l'est pas.",
 hist:"De l'italien <i>risco</i>, mot de marins, et son origine est l'une des plus <b>disputées</b> du lexique : on a proposé le latin <i>resecum</i>, « ce qui coupe », d'où l'écueil ; le grec <i>rhiza</i>, la racine ou le rocher ; l'arabe <i>rizq</i>, la part attribuée par le sort. Aucune ne fait consensus. La distinction entre risque et incertitude, elle, est due à Frank Knight en 1921, et c'est elle qui compte.",
 ex:"Ce n'est pas un <b>risque</b>, c'est une incertitude : personne ne peut en estimer la probabilité."},

{id:"zenith", mot:"zénith", nat:"nom masculin", reg:"courant",
 def:"Le point du ciel situé à la verticale de l'observateur ; au figuré, le point culminant.",
 hist:"Le mot est né d'une <b>faute de copiste</b>. L'arabe <i>samt ar-ra's</i>, « le chemin au-dessus de la tête », a été abrégé en <i>samt</i>, transcrit <i>senit</i> dans les manuscrits latins parce que le <b>m</b> de l'écriture gothique se lisait aisément <b>ni</b>. L'erreur est passée dans l'usage, puis dans toutes les langues d'Europe. Le même mot arabe, transmis correctement, a donné <b>azimut</b> : deux mots français pour un seul mot arabe, dont l'un est une coquille.",
 ex:"Au <b>zénith</b> de sa carrière, ce qui en astronomie ne dure qu'un instant."},

{id:"azimut", mot:"azimut", nat:"nom masculin", reg:"courant",
 def:"L'angle horizontal entre une direction de référence et celle d'un objet observé.",
 hist:"De l'arabe <i>as-sumūt</i>, pluriel de <i>samt</i>, « le chemin » — exactement le mot qui a produit <b>zénith</b> par mélecture. Celui-ci a été transmis sans accident, avec l'article agglutiné comme dans <i>alcool</i>, <i>algèbre</i> ou <i>alchimie</i>. L'expression « tous azimuts » vient du vocabulaire militaire français des années 1960 : une défense capable de riposter dans toutes les directions, et non vers un seul adversaire désigné.",
 ex:"Une stratégie tous <b>azimuts</b>, ce qui est souvent une façon polie de dire qu'il n'y en a pas."},

{id:"licorne", mot:"licorne", nat:"nom féminin", reg:"courant",
 def:"L'animal fabuleux à corne unique ; en capital-risque, une société non cotée valorisée au-delà du milliard de dollars.",
 hist:"Le mot a <b>avalé son article</b>. De l'unicorne on est passé à <i>l'icorne</i>, puis la coupure s'est déplacée et le <b>l</b> est resté collé au nom. Le français a plusieurs mots ainsi soudés : <b>lierre</b>, de <i>l'ierre</i> ; <b>loriot</b>, de <i>l'oriot</i> ; <b>luette</b>, de <i>l'uette</i>. Le sens financier date de 2013 et vient du capital-risque américain : l'image visait la rareté — ce qui, depuis, a mal vieilli.",
 ex:"Trois <b>licornes</b> dans le portefeuille, et deux qui ont depuis été revalorisées à la baisse."},

{id:"lierre", mot:"lierre", nat:"nom masculin", reg:"courant",
 def:"La plante grimpante à feuilles persistantes qui s'accroche par des racines adventives.",
 hist:"Du latin <i>hedera</i>, qui a donné l'ancien français <i>iere</i>. On disait <i>l'iere</i>, et l'article s'est agglutiné au nom, exactement comme dans <b>licorne</b> et <b>loriot</b>. Le phénomène s'appelle l'<b>agglutination</b> ; son inverse, la <b>déglutination</b>, explique <i>orange</i>, venu de l'arabe <i>nāranj</i> par l'italien, où le <b>n</b> initial a été pris pour celui de l'article et perdu en route.",
 ex:"Un <b>lierre</b> qui ne tue pas l'arbre mais qu'on accuse toujours."},

{id:"dinde", mot:"dinde", nat:"nom féminin", reg:"courant",
 def:"Le gros gallinacé d'élevage, originaire d'Amérique du Nord.",
 hist:"Contraction de <b>poule d'Inde</b> — les Indes désignant les Indes occidentales, c'est-à-dire l'Amérique. L'oiseau a été baptisé d'après une erreur de géographie qui remonte à Colomb, et chaque langue s'est trompée à sa façon : l'anglais dit <i>turkey</i>, le turc l'appelle <i>hindi</i>, le portugais <i>peru</i>. Personne ne le nomme d'après son pays réel. Le sens injurieux est attesté dès le XVII<sup>e</sup> siècle.",
 ex:"La <b>dinde</b> est américaine, et quatre langues au moins la croient venue d'ailleurs."},

{id:"forain", mot:"forain", nat:"adjectif et nom", reg:"courant",
 def:"Qui est du dehors, étranger au lieu ; aujourd'hui, celui qui tient boutique sur les marchés et les fêtes.",
 hist:"Du latin <i>foranus</i>, « du dehors », de <i>foris</i>, la porte — même racine que <b>forestier</b>, <b>hors</b> et <b>forclos</b>. Le mot n'a aucun rapport d'origine avec la <b>foire</b> (du latin <i>feria</i>, le jour de fête) : c'est l'usage qui les a rapprochés, parce que les marchands venus du dehors tenaient précisément les foires. Un cas net de <b>réétymologisation</b> — le sens actuel vient d'un rapprochement fautif entré dans l'usage.",
 ex:"Un marchand <b>forain</b>, c'est-à-dire d'ailleurs, avant d'être quelqu'un de la fête."},

{id:"enerve", mot:"énervé", nat:"adjectif", reg:"courant",
 def:"Aujourd'hui : agacé, irrité. Autrefois : privé de force, amolli — soit l'inverse.",
 hist:"Du latin <i>enervare</i>, « ôter les nerfs », les nerfs valant pour la vigueur. Un homme énervé était un homme sans ressort, et Bossuet pouvait parler d'un courage énervé. Le sens moderne est né d'un contresens sur ce que « avoir des nerfs » signifiait, et s'est imposé au XIX<sup>e</sup> siècle. Le mot est donc passé de « sans énergie » à « trop d'énergie » : c'est ce qu'on appelle une <b>énantiosémie</b>, quand un mot finit par désigner le contraire de son sens initial.",
 ex:"Un style <b>énervé</b>, chez un auteur classique, signifie mou — et le contresens est garanti."},

{id:"gener", mot:"gêner", nat:"verbe", reg:"courant",
 def:"Causer une légère contrariété ou un embarras.",
 hist:"Le mot vient de la <b>géhenne</b>, c'est-à-dire de l'enfer : <i>Gê-Hinnom</i>, la vallée de Hinnom près de Jérusalem, lieu de sacrifices d'enfants devenu l'image du châtiment éternel. En ancien français, <i>gehine</i> désignait la <b>torture judiciaire</b>, et <i>gehiner</i> c'était mettre à la question. De l'instrument de supplice à « cela vous gêne si j'ouvre la fenêtre », l'affaiblissement est l'un des plus spectaculaires de la langue.",
 ex:"« Ne vous <b>gênez</b> pas » a donc voulu dire, littéralement, « ne vous torturez pas »."},

{id:"rival", mot:"rival", nat:"nom et adjectif", reg:"courant",
 def:"Celui qui dispute à un autre ce que tous deux veulent obtenir.",
 hist:"Du latin <i>rivalis</i>, qui désignait les riverains se partageant le même <i>rivus</i>, le même cours d'eau. Le droit romain connaissait l'<i>actio aquae pluviae arcendae</i> et des querelles d'irrigation sans fin : les voisins du ruisseau étaient par position des adversaires, puisque l'eau prise en amont manquait en aval. La rivalité est donc née d'une <b>ressource partagée et insuffisante</b>, ce qui reste la définition économique du mot — un bien est dit rival quand la consommation de l'un prive l'autre.",
 ex:"Deux fonds <b>rivaux</b> sur le même actif, au sens propre du terme : la ressource ne se partage pas."},

{id:"etonner", mot:"étonner", nat:"verbe", reg:"courant",
 def:"Surprendre, causer une légère stupeur.",
 hist:"Du latin populaire <i>extonare</i>, « frapper du tonnerre ». Au XVI<sup>e</sup> siècle, être étonné c'était être <b>foudroyé</b>, assommé, et l'on disait d'un mur étonné qu'il était ébranlé jusqu'aux fondations — sens qui survit en maçonnerie. Le mot a suivi le sort de <b>terrible</b>, <b>formidable</b>, <b>affreux</b> et <b>épouvantable</b>, tous usés par l'emphase : l'hyperbole se dévalue à l'usage, et c'est un mécanisme général de la langue.",
 ex:"Chez Pascal, un homme <b>étonné</b> est un homme terrassé, pas un homme intrigué."},

{id:"ennuyer", mot:"ennuyer", nat:"verbe", reg:"courant",
 def:"Causer de la lassitude ou une contrariété mineure.",
 hist:"Du latin populaire <i>inodiare</i>, « rendre odieux », de la locution <i>in odio esse</i>, être en haine. L'<b>ennui</b> classique n'est pas la lassitude mais une détresse profonde : c'est en ce sens que Pascal et les moralistes du XVII<sup>e</sup> siècle l'emploient, et qu'il traduit l'<b>acédie</b> des moines. L'affadissement a été si complet que le français a dû réemprunter un mot pour l'état d'origine : le <i>spleen</i> anglais, puis l'angoisse.",
 ex:"L'<b>ennui</b> chez Pascal est voisin du désespoir, pas d'une soirée ratée."},

{id:"vilain", mot:"vilain", nat:"adjectif et nom", reg:"courant",
 def:"Laid, moralement bas ; dans la langue féodale, le paysan libre.",
 hist:"Du latin <i>villanus</i>, l'habitant de la <i>villa</i>, le domaine rural. Le mot désignait un statut, non un défaut : le vilain n'était pas serf, il était roturier. C'est le mépris de classe qui a fait le reste, et le français en a plusieurs exemples : <b>rustre</b> et <b>rustique</b> du paysan, <b>manant</b> de celui qui demeure, <b>goujat</b> du valet, <b>paysan</b> lui-même employé comme insulte. L'anglais a fait pire avec <i>villain</i>, qui désigne désormais le scélérat.",
 ex:"« Vilain » a d'abord dit un rang, et la langue a transformé le rang en caractère."},

{id:"cretin", mot:"crétin", nat:"nom et adjectif", reg:"courant",
 def:"Un imbécile ; historiquement, une personne atteinte de l'affection due à la carence en iode.",
 hist:"Du franco-provençal des Alpes <i>crétin</i>, c'est-à-dire <b>chrétien</b>. Les populations des vallées alpines, où l'eau manquait d'iode, présentaient des troubles du développement liés à l'hypothyroïdie ; les nommer chrétiens était une manière d'affirmer qu'ils demeuraient des hommes, et non des bêtes. Le mot le plus méprisant du français a donc commencé comme une <b>protestation d'humanité</b>. Même mouvement pour <b>benêt</b>, issu de <i>benedictus</i>, le béni.",
 ex:"Le mot a été une défense avant d'être une injure, ce qui devrait suffire à le retirer de l'usage."},

{id:"imbecile", mot:"imbécile", nat:"nom et adjectif", reg:"courant",
 def:"Dépourvu d'intelligence.",
 hist:"Du latin <i>imbecillus</i>, qui signifiait <b>faible de corps</b>, chétif, sans force. L'étymologie traditionnelle le décompose en <i>in-</i> privatif et <i>baculum</i>, le bâton — celui qui n'a pas d'appui — mais elle est <b>contestée</b>. Jusqu'au XVII<sup>e</sup> siècle, un vieillard imbécile était un vieillard affaibli. Le passage du physique au mental est le même que pour <b>débile</b>, du latin <i>debilis</i>, infirme, qui a suivi exactement la même pente.",
 ex:"Chez Montaigne, l'<b>imbécillité</b> du corps n'a rien à voir avec celle de l'esprit."},

{id:"idiot", mot:"idiot", nat:"nom et adjectif", reg:"courant",
 def:"Sot, dépourvu de jugement.",
 hist:"Du grec <i>idiôtês</i>, de <i>idios</i>, « propre, particulier » : l'idiot est d'abord le <b>simple particulier</b>, celui qui ne prend aucune part aux affaires publiques, puis le non-spécialiste, le profane. Le mot n'implique aucune déficience, seulement un retrait du commun — ce qui en dit long sur ce qu'une cité grecque pensait de la vie privée. Le même radical a donné <b>idiome</b>, la langue propre à un peuple, et <b>idiosyncrasie</b>.",
 ex:"Étymologiquement, l'<b>idiot</b> est celui qui ne s'occupe que de ses affaires."},

{id:"formidable", mot:"formidable", nat:"adjectif", reg:"courant",
 def:"Aujourd'hui : excellent. Dans la langue classique : qui inspire la terreur.",
 hist:"Du latin <i>formidabilis</i>, de <i>formido</i>, l'effroi. Une armée formidable était une armée <b>effrayante</b>, et c'est en ce sens que l'emploient Racine et Bossuet. Le basculement vers l'éloge est du XX<sup>e</sup> siècle et vient de l'emphase familière, par le même mécanisme qui a transformé <b>terrible</b>, <b>énorme</b> et <b>monstrueux</b> en compliments. L'anglais, lui, a gardé le sens d'origine : <i>a formidable opponent</i> n'est pas un adversaire sympathique.",
 ex:"Un adversaire <b>formidable</b> en anglais est redoutable ; en français, il est charmant."},

{id:"prosaique", mot:"prosaïque", nat:"adjectif", reg:"soutenu",
 def:"Qui manque d'élévation ou de poésie ; terre à terre.",
 hist:"Du latin <i>prosa</i>, la prose, elle-même issue de <i>prosa oratio</i>, le discours qui va <b>droit devant</b> — de <i>prorsus</i>, contraction de <i>proversus</i>, « tourné en avant ». Le vers, à l'inverse, vient de <i>versus</i>, le sillon qu'on retourne au bout du champ : le laboureur tourne, le poète revient à la ligne. Les deux mots viennent donc du labour, et la prose est la ligne qui ne tourne pas.",
 ex:"Une objection <b>prosaïque</b> mais décisive : qui paie, et quand."},

{id:"deliquescent", mot:"déliquescent", nat:"adjectif", reg:"soutenu",
 def:"En décomposition, qui se délite ; en chimie, qui se liquéfie en absorbant l'humidité de l'air.",
 hist:"Du latin <i>deliquescere</i>, « se fondre, se dissoudre », de <i>liquere</i>, être liquide — même famille que <b>liqueur</b>, <b>liquide</b> et <b>liquidation</b>. Le sens chimique est le sens propre : un sel déliquescent, comme le chlorure de calcium, se dissout dans l'eau qu'il capte dans l'air. Le sens figuré, apparu au XIX<sup>e</sup> siècle, en garde l'image juste — non pas une ruine qui s'effondre, mais une structure qui <b>perd sa tenue</b> sans qu'on touche à rien.",
 ex:"Une gouvernance <b>déliquescente</b> : rien n'a cassé, tout a cessé de tenir."},
{id:"strategie", mot:"stratégie", nat:"nom féminin", reg:"courant",
 def:"L'art de disposer l'ensemble des moyens en vue d'une fin — par opposition à la tactique, qui règle l'engagement local.",
 hist:"Du grec <i>stratēgia</i>, de <i>stratēgos</i>, le général : <i>stratos</i>, l'armée, et <i>agein</i>, conduire. Le mot n'entre en français qu'au XIX<sup>e</sup> siècle, avec la théorie militaire allemande — avant cela on disait <b>stratagème</b>, qui n'est pas la même chose. La distinction grecque reste la seule définition sérieuse du mot, et elle est utile en conseil : une stratégie se juge sur l'allocation des moyens, pas sur l'énoncé d'une intention.",
 ex:"Ce n'est pas une <b>stratégie</b>, c'est une liste de souhaits : rien n'y arbitre entre deux emplois du même euro."},

{id:"tactique", mot:"tactique", nat:"nom féminin et adjectif", reg:"courant",
 def:"L'art de disposer ses forces dans un engagement déterminé.",
 hist:"Du grec <i>taktikē technē</i>, l'art de ranger, de <i>tassein</i>, mettre en ordre — même racine que <b>syntaxe</b>, l'ordre des mots, et <b>taxinomie</b>, l'ordre des espèces. La formule qui circule partout — la stratégie sans tactique est le chemin le plus lent vers la victoire, la tactique sans stratégie est le bruit avant la défaite — est prêtée à Sun Tzu, et ne figure <b>nulle part</b> dans <i>L'Art de la guerre</i> : c'est une reformulation moderne, bonne à retenir et mauvaise à citer.",
 ex:"Excellente <b>tactique</b> de négociation, au service d'une position qu'il n'aurait pas fallu prendre."},

{id:"logistique", mot:"logistique", nat:"nom féminin et adjectif", reg:"courant",
 def:"L'organisation des moyens matériels d'une opération : transport, stockage, ravitaillement.",
 hist:"Deux mots sans rapport se cachent sous celui-ci. La logistique militaire vient du français <b>loger</b>, par le <i>maréchal des logis</i>, l'officier chargé du cantonnement des troupes ; c'est Jomini qui en fait, en 1838, l'une des trois branches de l'art de la guerre. La logistique des mathématiciens, elle, vient du grec <i>logistikos</i>, « relatif au calcul ». Deux homonymes parfaits, et l'on confond régulièrement leurs étymologies.",
 ex:"La thèse d'investissement était juste, la <b>logistique</b> de l'intégration ne l'était pas."},

{id:"capituler", mot:"capituler", nat:"verbe", reg:"courant",
 def:"Cesser le combat en acceptant des conditions ; par extension, renoncer.",
 hist:"Du latin médiéval <i>capitulare</i>, « rédiger par chapitres », de <i>capitula</i>. Capituler, c'est d'abord <b>négocier les articles</b> d'une convention — l'acte suppose donc une discussion, et non une soumission pure. La reddition sans condition s'appelait précisément une reddition, pas une capitulation. Même famille que <b>chapitre</b>, <b>chapiteau</b>, <b>cheptel</b> et <b>capital</b>, tous de <i>caput</i>, la tête.",
 ex:"Il n'a pas <b>capitulé</b>, au sens strict : il n'a obtenu aucun article en échange."},

{id:"sabotage", mot:"sabotage", nat:"nom masculin", reg:"courant",
 def:"La dégradation volontaire d'un matériel ou d'un travail en vue d'entraver une activité.",
 hist:"De <b>saboter</b>, qui signifiait d'abord travailler grossièrement, bâcler — et faire du bruit avec ses sabots. La légende selon laquelle les ouvriers jetaient leurs sabots dans les machines est une <b>étymologie populaire</b> : rien ne l'atteste, et le sens attesté est celui de l'ouvrage mal fait. Le mot prend son sens militant dans le syndicalisme français de la fin du XIX<sup>e</sup> siècle, comme tactique de lutte alternative à la grève.",
 ex:"Le mot ne vient pas du sabot jeté dans l'engrenage : il vient du travail bâclé."},

{id:"debacle", mot:"débâcle", nat:"nom féminin", reg:"courant",
 def:"Une déroute soudaine et complète ; au sens propre, la rupture des glaces d'un fleuve au printemps.",
 hist:"De <b>débâcler</b>, « ôter la bâcle », la barre qui ferme une porte ou retient les bateaux dans un port. Le sens premier est fluvial : la débâcle est le moment où la glace cède et où tout part d'un coup en aval — image exacte de ce que le mot désigne au figuré, un effondrement qui n'est pas progressif mais libéré. L'<b>embâcle</b> est l'opération inverse, l'accumulation qui bloque.",
 ex:"Trois mois d'embâcle, puis la <b>débâcle</b> en huit jours : c'est la forme habituelle de ces crises."},

{id:"guerilla", mot:"guérilla", nat:"nom féminin", reg:"courant",
 def:"Une guerre menée par petites unités irrégulières, par harcèlement plutôt que par bataille.",
 hist:"De l'espagnol <i>guerrilla</i>, diminutif de <i>guerra</i> : littéralement la « petite guerre ». Le français l'emprunte pendant la guerre d'Espagne de 1808-1814, où les armées napoléoniennes en firent l'expérience. Détail savoureux : <i>guerra</i> et <b>guerre</b> ne sont pas latins mais germaniques, du francique <i>werra</i> — les langues romanes ont perdu le <i>bellum</i> latin, qui ne survit que dans <b>belliqueux</b>, <b>belligérant</b> et <b>rebelle</b>.",
 ex:"Une <b>guérilla</b> procédurale : aucune bataille, et le dossier immobilisé deux ans."},

{id:"embuche", mot:"embûche", nat:"nom féminin", reg:"soutenu",
 def:"Un piège dressé sur le chemin de quelqu'un ; au pluriel, les difficultés d'une entreprise.",
 hist:"De l'ancien français <i>embuschier</i>, se cacher dans le <i>bosc</i>, le bois — l'embûche est au sens propre l'attente en forêt. Le même radical a donné <b>embuscade</b>, passé par l'italien <i>imboscata</i>, et <b>débusquer</b>, faire sortir du bois. Noter l'accent circonflexe, qui signale le <i>s</i> disparu : <i>busche</i> est devenu <i>bûche</i>, comme <i>hostel</i> est devenu <b>hôtel</b>.",
 ex:"Le montage ne présente pas de difficulté de principe, seulement des <b>embûches</b> fiscales."},

{id:"pionnier", mot:"pionnier", nat:"nom masculin", reg:"courant",
 def:"Celui qui ouvre la voie le premier.",
 hist:"De <b>pion</b>, le fantassin, du bas latin <i>pedo</i>, de <i>pes</i>, le pied. Le pionnier était le soldat du génie envoyé en avant pour déblayer, construire les ponts et préparer le passage de l'armée : un terrassier, pas un héros. Le même <i>pion</i> a donné la pièce des échecs et, par le pédagogue qui surveille à pied, le surveillant des lycées. Le sens de défricheur de terres nouvelles nous est revenu de l'anglais <i>pioneer</i>.",
 ex:"Les <b>pionniers</b> du secteur sont ceux qui ont déblayé, et rarement ceux qui ont encaissé."},

{id:"arriver", mot:"arriver", nat:"verbe", reg:"fondamental",
 def:"Parvenir au terme d'un trajet.",
 hist:"Du latin populaire <i>arripare</i>, de <i>ad ripam</i> : « parvenir à la rive ». Le mot le plus banal du français est un terme de navigation — arriver, c'est <b>toucher la berge</b>, et l'on n'arrivait proprement que par eau. Le vocabulaire courant est plein de ces métaphores maritimes éteintes : <b>échouer</b>, <b>sombrer</b>, <b>dériver</b>, <b>être à flot</b>, <b>avoir le vent en poupe</b>, <b>naviguer à vue</b>.",
 ex:"On n'<b>arrive</b>, étymologiquement, qu'en touchant la rive."},

{id:"fret", mot:"fret", nat:"nom masculin", reg:"métier",
 def:"Le prix du transport d'une marchandise ; par extension, la marchandise transportée elle-même.",
 hist:"Du néerlandais <i>vracht</i>, la charge d'un navire. Tout le vocabulaire français du commerce maritime vient du nord : <b>bâbord</b> et <b>tribord</b> du néerlandais, <b>cargaison</b> de l'espagnol, <b>avarie</b> de l'arabe par l'italien. Le mot se prononce avec le <i>t</i> final, contrairement à l'usage général du français — vestige de son emprunt tardif. <b>Affréter</b> un navire, c'est en louer la capacité.",
 ex:"Le <b>fret</b> a doublé, et la marge brute du contrat a disparu avec."},

{id:"avarie", mot:"avarie", nat:"nom féminin", reg:"juridique",
 def:"Un dommage subi par un navire ou sa cargaison ; en droit maritime, les frais et pertes d'une expédition.",
 hist:"De l'italien <i>avaria</i>, de l'arabe <i>'awār</i>, le défaut, le dommage. Le mot porte l'une des plus vieilles règles du droit : l'<b>avarie commune</b>, héritée de la <i>lex Rhodia</i>, veut que le sacrifice délibéré d'une partie de la cargaison pour sauver le navire soit réparti entre tous les intéressés, et non supporté par le seul propriétaire des marchandises jetées. C'est une mutualisation du risque antérieure de deux millénaires à l'assurance.",
 ex:"Jeter la cargaison pour sauver le navire relève de l'<b>avarie commune</b> : tout le monde contribue."},

{id:"equiper", mot:"équiper", nat:"verbe", reg:"fondamental",
 def:"Pourvoir du nécessaire pour une activité.",
 hist:"Du vieux norrois <i>skipa</i>, « armer un navire », de <i>skip</i>, le navire — le même mot que l'anglais <i>ship</i>. Équiper, c'est donc littéralement <b>gréer un bateau</b>, et toute la famille en descend : l'<b>équipage</b> est d'abord l'armement d'un navire, puis son personnel, et l'<b>équipe</b> est une dérivation de celle-ci. Quand on parle d'une équipe de management, on parle sans le savoir d'un équipage.",
 ex:"L'<b>équipe</b> et l'équipage sont le même mot : un groupe constitué pour une traversée."},

{id:"corsaire", mot:"corsaire", nat:"nom masculin", reg:"juridique",
 def:"Un armateur privé autorisé par son État à capturer les navires ennemis — à distinguer strictement du pirate.",
 hist:"De l'italien <i>corsaro</i>, du latin <i>cursus</i>, la course, au sens de la razzia maritime. La distinction est <b>juridique et non morale</b> : le corsaire détient une lettre de course, agit pour un État en guerre, et doit faire juger ses prises par un tribunal ; le pirate n'a pas de commettant et relève, en droit international, de la compétence de tous. La course a été abolie par la déclaration de Paris de 1856.",
 ex:"Surcouf était un <b>corsaire</b>, c'est-à-dire un entrepreneur sous licence d'État."},

{id:"naufrage", mot:"naufrage", nat:"nom masculin", reg:"courant",
 def:"La perte d'un navire ; au figuré, l'échec total d'une entreprise.",
 hist:"Du latin <i>naufragium</i>, composé de <i>navis</i>, le navire, et <i>frangere</i>, briser — la <b>brisure du bateau</b>. Le second élément a donné <b>fragile</b>, <b>fraction</b>, <b>effraction</b> et <b>fragment</b>. Le droit a longtemps connu le <i>droit de bris</i>, qui attribuait au seigneur riverain les biens échoués, et c'est contre ce droit que se sont construites les premières règles d'assistance en mer.",
 ex:"Un <b>naufrage</b> industriel, au sens propre : l'ensemble s'est brisé, pièce par pièce."},

{id:"ecueil", mot:"écueil", nat:"nom masculin", reg:"soutenu",
 def:"Un rocher à fleur d'eau dangereux pour la navigation ; au figuré, l'obstacle contre lequel une entreprise se brise.",
 hist:"De l'ancien provençal <i>escueyll</i>, du latin <i>scopulus</i>, lui-même du grec <i>skopelos</i>, le rocher d'où l'on observe — même racine que <b>scope</b> et <b>épiscopal</b>, celui qui surveille. L'écueil est donc, à l'origine, un poste de guet : le même rocher sert à voir venir et à faire sombrer. C'est l'une des hypothèses retenues pour l'étymologie de <b>risque</b>, le <i>resecum</i>, l'écueil qui coupe.",
 ex:"Le principal <b>écueil</b> n'est pas la valorisation, c'est la clause de sortie."},

{id:"sillage", mot:"sillage", nat:"nom masculin", reg:"courant",
 def:"La trace laissée derrière lui par un navire en mouvement ; au figuré, l'influence durable de quelqu'un.",
 hist:"De <b>siller</b>, variante de <i>cingler</i>, « naviguer à bonne allure », que l'on rattache généralement au vieux norrois <i>sigla</i>, faire voile. Le mot a été rapproché du <b>sillon</b> du laboureur, et l'image a tenu : les deux sont une trace ouverte et refermée. On dit « dans le sillage de » exactement comme on dit « marcher dans les traces de » — à ceci près que le sillage s'efface.",
 ex:"Trois fonds lancés dans le <b>sillage</b> du premier, et deux qui ont oublié pourquoi il avait marché."},

{id:"tribord", mot:"tribord", nat:"nom masculin", reg:"métier",
 def:"Le côté droit d'un navire quand on regarde vers l'avant. Bâbord est le côté gauche.",
 hist:"Du néerlandais <i>stierboord</i>, « le bord de la barre » : avant le gouvernail d'étambot, on gouvernait avec un aviron placé à droite. <b>Bâbord</b> vient de <i>bakboord</i>, « le bord du dos », parce que l'homme de barre, tourné vers son aviron, avait l'autre flanc derrière lui. L'anglais a gardé <i>starboard</i> et remplacé <i>larboard</i> par <i>port</i>, trop proche à l'oreille. Mnémotechnique : bâbord et tribord sont dans l'ordre alphabétique, comme gauche puis droite quand on regarde vers l'avant.",
 ex:"Les deux mots disent la position d'un rameur disparu depuis huit siècles."},

{id:"aliener", mot:"aliéner", nat:"verbe", reg:"juridique",
 def:"Transférer à autrui la propriété d'un bien ; rendre quelqu'un étranger à lui-même ou s'en faire un ennemi.",
 hist:"Du latin <i>alienare</i>, « rendre autre », de <i>alius</i>. Le même mot sert au transfert de propriété et à la folie, et la logique est la même dans les deux cas : <b>ce qui était mien devient autre</b>. Le droit en tire l'<b>inaliénabilité</b> — un bien qu'on ne peut pas transférer — et la philosophie allemande en a tiré l'<i>Entfremdung</i> de Hegel et Marx, l'aliénation du travailleur devenu étranger au produit de son travail. Trois usages, une seule idée.",
 ex:"Une clause d'in<b>aliénabilité</b> de cinq ans, ce qui réduit l'intérêt du titre pour un minoritaire."},

{id:"emphyteotique", mot:"emphytéotique", nat:"adjectif", reg:"juridique",
 def:"Se dit d'un bail de très longue durée — de dix-huit à quatre-vingt-dix-neuf ans en droit français — conférant au preneur un droit réel sur l'immeuble.",
 hist:"Du grec <i>emphyteuein</i>, « planter dans », de <i>phyton</i>, la plante. Le nom dit tout de l'institution : un bail suffisamment long pour que le preneur puisse <b>planter des arbres</b> et en voir le fruit, donc pour qu'il ait intérêt à améliorer un fonds qui n'est pas le sien. L'invention est grecque, reprise par le droit romain tardif, et elle reste l'outil standard du financement immobilier public.",
 ex:"Un bail <b>emphytéotique</b> de soixante-dix ans, ce qui change entièrement le calcul du preneur."},

{id:"desherence", mot:"déshérence", nat:"nom féminin", reg:"juridique",
 def:"L'état d'une succession sans héritier, dont les biens reviennent à l'État.",
 hist:"De <b>déshériter</b>, avec le suffixe des noms d'état. Le mot désigne un vide juridique que le droit refuse : aucun bien ne peut rester sans maître, et l'État recueille par défaut — non comme héritier, en droit français, mais par un droit propre. L'expression <b>en déshérence</b> s'est étendue aux comptes bancaires et aux contrats d'assurance-vie oubliés, qui font l'objet d'un régime spécifique depuis 2014.",
 ex:"Des titres <b>en déshérence</b> depuis douze ans, qu'il faudra traiter avant la cession."},

{id:"soulte", mot:"soulte", nat:"nom féminin", reg:"juridique",
 def:"La somme versée pour compenser une inégalité dans un échange ou un partage.",
 hist:"De l'ancien français <i>solte</i>, participe passé de <i>soldre</i>, du latin <i>solvere</i>, payer, délier — même famille que <b>solution</b>, <b>solvable</b>, <b>absoudre</b> et <b>dissoudre</b>. Payer une soulte, c'est littéralement <b>délier</b> ce qui restait attaché. Le mot est indispensable en opérations mixtes : dans un échange de titres avec soulte, c'est elle qui détermine le traitement fiscal de l'ensemble.",
 ex:"Échange de titres avec <b>soulte</b>, ce qui fait tomber une partie du report d'imposition."},

{id:"nantissement", mot:"nantissement", nat:"nom masculin", reg:"juridique",
 def:"L'affectation d'un bien incorporel en garantie d'une dette, sans dépossession du débiteur.",
 hist:"De <b>nantir</b>, « donner un gage », mot d'origine germanique passé par le normand. La réforme française des sûretés a fixé le partage : le <b>gage</b> porte sur les meubles corporels, le <b>nantissement</b> sur les meubles incorporels — créances, parts sociales, fonds de commerce. D'où l'emploi courant en financement d'acquisition : on nantit les titres de la cible, et c'est généralement la première garantie que demande le prêteur.",
 ex:"<b>Nantissement</b> des titres et des comptes bancaires, avec interdiction de distribuer."},

{id:"usufruit", mot:"usufruit", nat:"nom masculin", reg:"juridique",
 def:"Le droit d'utiliser un bien et d'en percevoir les revenus, sans pouvoir en disposer.",
 hist:"Du latin <i>usus fructus</i>. Le droit romain décomposait la propriété en trois attributs : l'<i>usus</i>, l'usage ; le <i>fructus</i>, la perception des fruits ; l'<i>abusus</i>, le droit de disposer et de détruire. L'usufruitier a les deux premiers, le <b>nu-propriétaire</b> le troisième. C'est une décomposition analytique vieille de deux mille ans, et l'ingénierie patrimoniale contemporaine n'a toujours rien trouvé de mieux.",
 ex:"Donation de la nue-propriété avec réserve d'<b>usufruit</b>, montage aussi vieux que le droit romain."},

{id:"salaire", mot:"salaire", nat:"nom masculin", reg:"fondamental",
 def:"La rémunération d'un travail subordonné.",
 hist:"Du latin <i>salarium</i>, de <i>sal</i>, le sel : une indemnité versée pour <b>acheter du sel</b>. L'idée répandue selon laquelle les légionnaires étaient payés en sel n'est pas établie — les sources décrivent une allocation en monnaie, affectée à cette dépense. Le sel a néanmoins laissé d'autres traces : la <b>gabelle</b>, l'anglais <i>worth his salt</i>, et le mot <b>salade</b>, qui n'est rien d'autre que ce qui a été salé.",
 ex:"Le mot vient du sel, mais le paiement en sel est une légende tenace."},

{id:"anodin", mot:"anodin", nat:"adjectif", reg:"soutenu",
 def:"Sans conséquence, insignifiant.",
 hist:"Du grec <i>anōdunos</i>, « sans douleur », de <i>a-</i> privatif et <i>odunē</i>, la douleur. C'était un terme de pharmacie : un anodin est un remède qui calme la douleur sans s'attaquer à la cause — exactement ce que désigne aujourd'hui <b>palliatif</b>. Le glissement vers « sans importance » s'est fait par l'idée d'un remède faible, puis d'un propos sans effet. Même racine dans <b>anodyne</b> en anglais, qui a gardé les deux sens.",
 ex:"Une clause d'apparence <b>anodine</b>, et qui porte tout le risque du contrat."},

{id:"inopine", mot:"inopiné", nat:"adjectif", reg:"soutenu",
 def:"Qui arrive sans qu'on l'ait prévu ni supposé possible.",
 hist:"Du latin <i>inopinatus</i>, de <i>opinari</i>, supposer, conjecturer — même racine qu'<b>opinion</b>. L'inopiné n'est pas seulement l'imprévu : c'est ce dont on n'avait même pas formé l'hypothèse, nuance que l'usage courant perd. Un contrôle inopiné est précisément celui qu'aucun calendrier ne laissait attendre ; un contrôle imprévu pourrait n'être qu'un contrôle mal anticipé.",
 ex:"Un contrôle <b>inopiné</b>, ce qui est tout le principe du contrôle."},

{id:"intrepide", mot:"intrépide", nat:"adjectif", reg:"soutenu",
 def:"Qui ne tremble pas devant le danger.",
 hist:"Du latin <i>intrepidus</i>, de <i>trepidus</i>, « agité, tremblant » — même racine que <b>trépidation</b> et <b>trépider</b>. L'intrépide n'est donc pas celui qui n'a pas peur, c'est celui dont le corps ne s'agite pas : la définition est <b>comportementale</b>, non psychologique, ce qui en fait un mot plus exact que « courageux ». Les Romains distinguaient soigneusement la <i>fortitudo</i>, vertu délibérée, de l'absence physique de tremblement.",
 ex:"Une présentation <b>intrépide</b> devant un comité hostile, ce qui n'est pas la même chose qu'une présentation bonne."}

];
