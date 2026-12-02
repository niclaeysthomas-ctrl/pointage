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
 ex:"Béotien en peinture, et prêt à l'admettre, ce qui est déjà la moitié du chemin."}

];
