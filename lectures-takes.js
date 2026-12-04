/* ═══════════════════════════════════════════════════════════════════
   🧠 LES TAKES — tes notes du 04/12/2026, creusées
   Douze textes nés d'une liste de notes brutes : drogues et prohibition,
   apprentissage automatique, économie des plateformes, démocratie et
   épistocratie, théologie, biologie.
   Même format que lectures.js : un trajet de RER par texte (~10 min).
   Quand une note contenait une erreur ou une légende, le texte le dit au
   lieu de la recopier — c'est tout l'intérêt de les développer.
   À charger APRÈS lectures.js, lectures-closing.js et lectures-ielts.js.
   ═══════════════════════════════════════════════════════════════════ */
const TAKE_LECS = [

{
id: "tk-nutt",
titre: "Le classement de Nutt",
sous: "Pourquoi l'alcool arrive en tête d'un classement de nocivité, et ce que ce classement ne dit pas",
note: "Drogues MDMA : alcool plus nocif, 16 critères. Tout le monde est contre la prohibition, mais pour quelles raisons a-t-elle eu lieu ?",
src: "Tes notes du 4 décembre 2026",
min: 10,
corps: `
<p>Le classement dont tu parles existe et il est précis. En novembre 2010, <em>The Lancet</em> publie « Drug harms in the UK: a multicriteria decision analysis », signé David Nutt, Leslie King et Lawrence Phillips. Nutt avait été, l'année précédente, limogé de son poste de président du comité consultatif britannique sur les drogues pour avoir dit publiquement que l'ecstasy était moins dangereuse que l'équitation. L'article est sa réponse méthodique.</p>
<p>La méthode compte autant que le résultat. Vingt experts notent vingt substances sur <strong>seize critères</strong>, séparés en deux blocs. Neuf critères de dommage à l'usager : mortalité directe, mortalité indirecte, dommages physiques, dépendance, altération mentale, perte de biens, perte de relations, etc. Sept critères de dommage à autrui : blessures, criminalité, dommages environnementaux, coût économique, dégâts familiaux, atteinte à la communauté, coût international. Chaque critère reçoit un poids, et on additionne.</p>
<p>Résultat sur 100 : l'<strong>alcool arrive premier avec 72</strong>, devant l'héroïne (55) et le crack (54). L'ecstasy (MDMA) est à 9, le cannabis à 20, les champignons à 6.</p>

<h4>Ce que le chiffre veut dire exactement</h4>
<p>Il faut être honnête sur ce que ce 72 recouvre, parce que c'est là que les deux camps trichent. Si on ne regarde que le dommage à l'usager, l'alcool n'est pas premier : le crack et l'héroïne le dépassent. L'alcool prend la tête grâce au second bloc — les dommages aux autres — où il écrase tout : violences, accidents, coûts pour la société, familles. Et il les écrase en grande partie parce qu'il est <em>légal et consommé massivement</em>. Un produit utilisé par quarante millions de personnes génère mécaniquement plus de dommages agrégés qu'un produit utilisé par cent mille.</p>
<p>C'est la critique principale adressée à Nutt, et elle est légitime : le classement mesure un dommage social total, pas une dangerosité par dose ni par usager. On ne peut donc pas en tirer « l'alcool est plus dangereux que l'héroïne » sans préciser « pour la société britannique, à niveaux de consommation actuels ».</p>
<p>Mais la conclusion qui t'intéresse survit entièrement à cette objection : <strong>le classement légal des substances n'a aucune corrélation avec leur classement de nocivité</strong>, quel que soit le critère retenu. En droit britannique, l'ecstasy est classe A, au même niveau que l'héroïne. Sur l'échelle de nocivité, l'une est à 9 et l'autre à 55. Ce décalage est le fait brut qu'il faut expliquer.</p>

<h4>Alors pourquoi la prohibition ?</h4>
<p>Ta note pose la bonne question, et je vais te répondre franchement : la réponse « c'est un complot » est confortable et fausse, mais la réponse « c'était de la santé publique sincère » l'est tout autant. L'histoire réelle a quatre moteurs, et aucun n'est pharmacologique.</p>
<p><strong>Un : le produit est d'abord le marqueur d'un groupe.</strong> C'est le mécanisme le plus constant. L'opium est interdit aux États-Unis à partir des années 1870 par des ordonnances municipales visant explicitement les fumeries chinoises de San Francisco — fumer l'opium est criminalisé, le laudanum bu par les femmes blanches de la bourgeoisie, non. La cocaïne est criminalisée dans les années 1910 au son d'articles de presse sur les « nègres cocaïnés du Sud » (le <em>New York Times</em> publie en 1914 un texte affirmant qu'ils deviennent insensibles aux balles). Le cannabis suivra le même chemin avec les immigrés mexicains — c'est l'objet du texte suivant.</p>
<p><strong>Deux : la prohibition est un sous-produit de la politique étrangère.</strong> Les premiers traités internationaux sur l'opium (Shanghai 1909, La Haye 1912) sont une manœuvre américaine pour se rapprocher de la Chine contre les intérêts britanniques. Le Harrison Act de 1914, qui fonde la prohibition fédérale américaine des narcotiques, est voté pour mettre le droit interne en conformité avec un traité négocié pour des raisons diplomatiques. L'ordre juridique international des drogues précède la demande sociale de prohibition, il ne la suit pas.</p>
<p><strong>Trois : le véhicule fiscal.</strong> Le Harrison Act ne dit jamais « interdit ». Il institue une taxe et un enregistrement des professionnels habilités. La Constitution américaine de l'époque ne donnait pas à l'État fédéral de pouvoir de police générale — mais elle lui donnait le pouvoir de lever l'impôt. La prohibition passe donc par le code des impôts, et c'est le Trésor qui l'applique. Retiens ce détail : il explique pourquoi la machine répressive américaine naît <em>dans l'administration fiscale</em>.</p>
<p><strong>Quatre : l'effet de cliquet administratif.</strong> Une fois un bureau créé pour appliquer une interdiction, il a un intérêt propre à ce que l'interdiction demeure et s'étende. C'est le sujet du texte sur Anslinger et la DEA.</p>

<h4>Et la prohibition de l'alcool, alors ?</h4>
<p>Elle est l'exception qui éclaire la règle, et elle mérite qu'on s'y arrête, parce qu'elle est la seule prohibition américaine qui ait été <em>annulée</em>.</p>
<p>Le dix-huitième amendement (1920) est l'aboutissement d'un siècle de mobilisation protestante, rurale et largement féminine — l'Anti-Saloon League, la Woman's Christian Temperance Union. Le saloon est le lieu où l'ouvrier dépense sa paie ; interdire l'alcool est, dans la tête de beaucoup de militantes, une mesure de protection des femmes mariées à une époque où elles n'ont ni le droit de vote ni de patrimoine propre. Ce n'est pas rien, et c'est rarement raconté.</p>
<p>Elle est abrogée treize ans plus tard, en 1933, et pas d'abord parce qu'elle avait échoué — la consommation d'alcool a réellement baissé, les cirrhoses aussi. Elle est abrogée parce que la Grande Dépression a vidé les caisses : avant 1920, les taxes sur l'alcool représentaient une part considérable des recettes fédérales. Le lobby pro-abrogation le plus efficace, l'Association against the Prohibition Amendment, est mené par des industriels qui expliquent qu'il faut retaxer la bière pour baisser l'impôt sur le revenu.</p>
<p>Autrement dit : <strong>l'alcool est redevenu légal pour une raison budgétaire, pas pharmacologique</strong>. Et il l'est resté parce qu'il bénéficie du seul privilège qui compte en la matière — avoir été légal au moment où la machine prohibitionniste s'est mise en route, et avoir eu, à ce moment-là, une industrie assez riche pour payer des avocats.</p>

<h4>Où ça porte, pour toi</h4>
<p>Il y a une leçon transposable à la finance et au conseil, et elle est plus importante que le sujet des drogues. Le classement de Nutt met en évidence un écart entre une <em>hiérarchie officielle</em> (le classement légal) et une <em>hiérarchie mesurée</em> (le score de nocivité). Chaque fois que tu vois un tel écart persister, cherche les trois mêmes choses : qui a été classé en premier et quand ; qui avait une rente à protéger à ce moment-là ; et quelle administration vit aujourd'hui de la classification. Les notations de crédit, les classifications sectorielles, les catégories prudentielles fonctionnent toutes ainsi. Une catégorie n'est presque jamais la description d'une réalité ; c'est le résidu fossilisé d'un rapport de force passé.</p>
`,
question: "Le classement de Nutt mesure le dommage social TOTAL, qui dépend du nombre d'usagers. Quelle mesure utiliserais-tu si tu voulais comparer la dangerosité intrinsèque de deux substances ? Et cette mesure serait-elle plus pertinente pour décider d'une politique publique ?",
plus: "Nutt, King &amp; Phillips, « Drug harms in the UK: a multicriteria decision analysis », <em>The Lancet</em>, 376 (2010) · David Courtwright, <em>Forces of Habit</em> — l'histoire mondiale des psychotropes · Daniel Okrent, <em>Last Call</em> — sur la prohibition américaine de l'alcool et son abrogation fiscale"
},

{
id: "tk-marijuana",
titre: "Pourquoi « marijuana »",
sous: "Un mot choisi pour son origine étrangère, et la machine administrative qu'il a servi à construire",
note: "Marijuana plutôt que cannabis pour racialiser le produit — à creuser. Histoire de la DEA. Les politiques tendent à aggraver les choses : safrole, précurseur de la MDMA. Parfois interdit par les lobbies de l'alcool pour supprimer la concurrence ?",
src: "Tes notes du 4 décembre 2026",
min: 10,
corps: `
<p>Je commence par corriger ta note sur un point : l'enjeu du mot « marijuana » n'est pas de <em>féminiser</em> qui que ce soit, c'est de rendre le produit <em>étranger</em>. La nuance change tout l'argument, et la version exacte est plus solide que la version approximative.</p>
<p>Jusqu'aux années 1920, la plante s'appelle en anglais <em>cannabis</em> ou <em>hemp</em>. C'est le nom qui figure dans la pharmacopée américaine, où les teintures de cannabis sont vendues en officine depuis le milieu du XIX<sup>e</sup> siècle. Un mot latin, médical, familier. Un Américain à qui l'on dirait qu'on va interdire le cannabis penserait au flacon dans son armoire à pharmacie.</p>
<p>« Marihuana » est le mot espagnol, apporté par les travailleurs mexicains qui arrivent en masse après la révolution de 1910, et dont la présence devient un sujet politique dans les États du Sud-Ouest pendant la Dépression. Employer ce mot-là, c'est faire entendre à l'auditeur américain que la chose vient d'ailleurs et appartient à quelqu'un d'autre.</p>

<h4>Anslinger, et ce qu'on peut lui attribuer honnêtement</h4>
<p>Harry Anslinger dirige le Federal Bureau of Narcotics de 1930 à 1962 — trente-deux ans, ce qui est en soi une donnée politique. Il est nommé au moment où la prohibition de l'alcool vacille, et son bureau dépend du Trésor. La suite s'explique largement par cette position : une administration dont l'objet principal est sur le point de disparaître doit s'en trouver un autre.</p>
<p>Ce qui est établi : Anslinger a mené une campagne de presse délibérée, a témoigné devant le Congrès en 1937 en citant des faits divers invérifiables, et a systématiquement employé « marihuana » plutôt que « cannabis » dans sa communication publique. Ses archives contiennent des formulations ouvertement racistes sur les usagers noirs et mexicains, qu'aucun historien sérieux ne conteste.</p>
<p>Ce qu'il faut nuancer : le mot « marihuana » circulait déjà dans la presse américaine du Sud-Ouest avant qu'Anslinger n'arrive, et plusieurs États avaient déjà légiféré. Il n'a donc pas inventé le procédé ; il l'a industrialisé et nationalisé. De même, la thèse populaire selon laquelle la prohibition du cannabis aurait été commandée par DuPont et Hearst pour protéger le nylon et la pâte à papier contre le chanvre est séduisante, souvent répétée, et <strong>pas soutenue par les historiens du sujet</strong> — les travaux de Richard Bonnie et Charles Whitebread, qui ont dépouillé les sources, n'en trouvent pas trace. Méfie-toi de cette version : elle est trop belle, et elle affaiblit l'argument racial qui, lui, est documenté.</p>
<p>Le Marihuana Tax Act de 1937 reprend d'ailleurs le véhicule fiscal du Harrison Act : il n'interdit pas, il taxe et impose un timbre que l'administration ne délivre jamais. En 1969, la Cour suprême l'invalide dans <em>Leary v. United States</em> — demander le timbre revenait à s'auto-incriminer, ce qui violait le cinquième amendement. Le Congrès répond en 1970 par le Controlled Substances Act, qui crée les cinq annexes toujours en vigueur et place le cannabis en annexe I, catégorie réservée aux substances sans usage médical reconnu. La DEA naît en 1973 de la fusion de plusieurs bureaux concurrents.</p>

<h4>La citation d'Ehrlichman, et ce qu'elle vaut</h4>
<p>Tu la croiseras partout, donc autant savoir ce qu'elle vaut. John Ehrlichman, conseiller de Nixon, aurait déclaré au journaliste Dan Baum : la campagne de Nixon avait deux ennemis, la gauche pacifiste et les Noirs ; on ne pouvait pas rendre illégal le fait d'être contre la guerre ou d'être noir, mais en associant les hippies à la marijuana et les Noirs à l'héroïne, puis en criminalisant les deux lourdement, on pouvait perturber ces communautés. « Savions-nous que nous mentions sur les drogues ? Bien sûr que oui. »</p>
<p>Deux réserves honnêtes. L'entretien date de 1994, la citation n'est publiée qu'en 2016, dans <em>Harper's</em>, après la mort d'Ehrlichman ; aucun enregistrement n'a été produit, et la famille d'Ehrlichman la conteste. Et Baum lui-même reconnaît qu'il n'avait pas de notes contemporaines. Elle est donc <em>invérifiable</em>, ce qui ne veut pas dire fausse — les effets qu'elle décrit, eux, sont documentés indépendamment par les statistiques d'incarcération. Utilise-la comme illustration, jamais comme preuve.</p>

<h4>Le safrole : ton meilleur argument</h4>
<p>Ta note sur le safrole est, à mon avis, la plus forte de la liste, et c'est celle qui démontre vraiment ce que tu veux démontrer.</p>
<p>Le safrole est le précurseur classique de la MDMA ; on l'extrait de l'huile de sassafras. À partir des années 1990, il devient un produit contrôlé au niveau international et les saisies s'intensifient, en particulier au Cambodge où l'arbre est abattu en masse. Résultat : la MDMA se raréfie en Europe vers 2008-2010, et la pureté des comprimés vendus comme « ecstasy » s'effondre.</p>
<p>Ce qui les remplace est pire. Les laboratoires passent au PMMA et au PMA, des molécules qui ressemblent à la MDMA mais dont la montée est lente — l'usager, ne sentant rien, reprend une dose — et dont la marge entre dose active et dose létale est bien plus étroite. Les Pays-Bas et la Grande-Bretagne enregistrent une série de morts liées à ces comprimés sur ces années-là. Puis les chimistes trouvent de nouvelles voies de synthèse à partir de précurseurs non contrôlés, la MDMA revient, et sa pureté grimpe <em>au-delà</em> des niveaux précédents, ce qui crée un nouveau problème de surdosage parce que les usagers avaient pris l'habitude de comprimés faibles.</p>
<p>C'est le mécanisme général, et il porte un nom : la <strong>« loi de fer de la prohibition »</strong>, formulée par Richard Cowan en 1986. Plus la répression est forte, plus les produits se concentrent. La raison est purement économique : le coût du risque pour le trafiquant dépend du volume transporté, pas de la puissance du produit. À risque égal, on transporte ce qui concentre le plus de doses par kilo. La prohibition de l'alcool l'avait déjà montré — la consommation de bière s'était effondrée au profit des spiritueux, et le <em>bathtub gin</em> frelaté aveuglait ses buveurs.</p>

<h4>Les lobbies de l'alcool : là aussi, sois précis</h4>
<p>Ton intuition est bonne, mais elle ne tient que si tu cites les cas vérifiables plutôt que la théorie générale.</p>
<p>Le cas le plus net est l'Arizona en 2016 : la Wine &amp; Spirits Wholesalers of America, fédération des grossistes américains en vins et spiritueux, a versé une contribution de plusieurs centaines de milliers de dollars au comité opposé à la proposition 205, qui visait à légaliser le cannabis récréatif. Le referendum a été rejeté de justesse. Les documents de financement de campagne sont publics ; c'est un fait, pas une interprétation. Plusieurs brasseurs ont depuis fait le chemin inverse en investissant dans les boissons cannabinoïdes — ce qui confirme la logique : le lobby ne défend pas une morale, il défend une part de marché, et il change de camp quand il peut acheter le concurrent.</p>
<p>En revanche, l'affirmation générale « la prohibition a été commandée par les alcooliers » est invérifiable et probablement fausse pour 1937. Garde la version faible, elle suffit amplement.</p>

<h4>Alors pourquoi le cannabis, et pas le reste ?</h4>
<p>Ta dernière question — pourquoi la critique de la prohibition se transpose au cannabis et pas aux autres produits — a une réponse qui n'a rien de pharmacologique.</p>
<p>Le cannabis a une base d'usagers large, insérée socialement, âgée, et dont une partie vote. Il a un usage médical défendable par des patients identifiables. Il se cultive, donc il peut avoir une filière agricole légale avec des intérêts locaux. Et il porte un récit de réparation : les statistiques d'arrestation racialement asymétriques sont publiques et chiffrables. L'héroïne et le crack n'ont aucune de ces quatre propriétés. La MDMA en a une seule — l'usage thérapeutique, en cours d'évaluation pour le stress post-traumatique — et c'est exactement par là que sa dépénalisation progresse, pas par l'argument de nocivité comparée.</p>
<p>Autrement dit : <strong>un produit ne sort pas de la prohibition parce qu'il est moins dangereux qu'on ne croyait, mais parce qu'il s'est constitué une coalition</strong>. C'est décevant si tu cherchais une victoire de la raison. C'est utile si tu veux comprendre comment une réglementation change pour de vrai.</p>
`,
question: "La « loi de fer de la prohibition » prédit que la répression concentre les produits. Quels autres marchés connais-tu où interdire un format pousse vers un format plus concentré — et donc plus risqué ? (Pense à la finance : que se passe-t-il quand on interdit un instrument plutôt qu'un comportement ?)",
plus: "Richard Bonnie &amp; Charles Whitebread, <em>The Marihuana Conviction</em> (1974) — l'enquête de référence sur 1937 · Dan Baum, « Legalize It All », <em>Harper's</em>, avril 2016 — la citation d'Ehrlichman, à lire avec ses réserves · Rapports de l'Observatoire européen des drogues sur la pureté de la MDMA et les décès liés au PMMA, 2010-2015"
},

{
id: "tk-ml",
titre: "La règle ou les exemples",
sous: "Ce qui sépare vraiment un algorithme classique d'un modèle appris, et les trois façons d'apprendre",
note: "Algo classique : on donne la règle. Machine learning : on donne les exemples. Supervisé, auto-supervisé, par renforcement.",
src: "Tes notes du 4 décembre 2026",
min: 10,
corps: `
<p>Ta formulation est exacte et vaut mieux que la plupart des définitions qu'on lit. Je vais la pousser jusqu'à l'endroit où elle devient opérationnelle — c'est-à-dire jusqu'au moment où elle te permet de décider, devant un problème réel, laquelle des deux approches employer.</p>
<p>Programme classique : tu écris la règle, la machine l'applique. Pour détecter un courriel indésirable, tu écris « si l'objet contient VIAGRA, alors indésirable ». Tu peux lire le programme, expliquer chaque décision, et corriger une erreur en modifiant une ligne.</p>
<p>Apprentissage automatique : tu fournis des milliers de courriels étiquetés « indésirable » ou « normal », et un algorithme d'optimisation cherche les paramètres d'une fonction qui reproduit au mieux ces étiquettes. Tu n'as jamais écrit la règle. Tu ne peux souvent pas la lire. Tu as spécifié un <em>objectif</em> et laissé une procédure trouver les moyens.</p>

<h4>Le vrai critère de choix</h4>
<p>La question n'est pas « quelle approche est moderne », elle est : <strong>sais-tu énoncer la règle ?</strong></p>
<p>Pour calculer une TVA, tu sais. Pour trier une liste, tu sais. Pour valider un IBAN, tu sais. Écrire ces règles à la main est plus rapide, plus sûr, vérifiable, et ne nécessite aucune donnée. Utiliser un modèle appris serait absurde.</p>
<p>Pour reconnaître un visage, tu ne sais pas. Tu reconnais le visage de ta mère en une fraction de seconde, et tu es incapable d'énoncer la règle que ton cerveau applique. C'est le <strong>paradoxe de Polanyi</strong> : « nous savons plus que nous ne pouvons dire ». Toutes les tentatives, dans les années 1970 et 1980, d'écrire à la main les règles de la vision ou du langage ont échoué, non par manque d'intelligence des chercheurs, mais parce que les règles n'existent pas sous forme énonçable.</p>
<p>L'apprentissage automatique est la réponse technique à ce paradoxe : <em>quand tu ne peux pas écrire la règle mais que tu peux reconnaître le bon résultat, fournis des exemples du bon résultat</em>. C'est la définition la plus utile que je connaisse.</p>

<h4>Le prix à payer</h4>
<p>Ce transfert n'est pas gratuit, et les trois contreparties sont exactement celles qui causent les ennuis en production.</p>
<p><strong>Tu perds l'explication.</strong> Un modèle à plusieurs milliards de paramètres ne contient aucune ligne qui dise pourquoi il a refusé un crédit. Ce n'est pas un problème d'ingénierie à résoudre, c'est la nature même de la méthode — et c'est pour cela que le règlement européen impose des contraintes de transparence sur certains usages.</p>
<p><strong>Tu hérites des données.</strong> Un modèle entraîné sur des décisions d'embauche passées apprend les régularités de ces décisions, discriminations comprises. Il ne reproduit pas un préjugé par malveillance : il a reçu pour consigne de reproduire les exemples, et il les reproduit bien. Le biais n'est pas un défaut du modèle, c'est une propriété fidèlement apprise des données.</p>
<p><strong>Tu ne contrôles plus la frontière.</strong> Un modèle interpole bien à l'intérieur de ce qu'il a vu et se comporte de façon imprévisible au-dehors. Un modèle de risque entraîné sur 2010-2019 n'a jamais vu de confinement. En mars 2020, les modèles de prévision de la demande du commerce de détail ont tous échoué simultanément, pour la même raison.</p>

<h4>Les trois façons d'apprendre</h4>
<p>Ta note cite les trois, mais ce qui les sépare n'est pas la technique : c'est <strong>d'où vient le signal qui dit au modèle qu'il s'est trompé</strong>. Pose-toi toujours cette question-là.</p>
<p><strong>Supervisé — le signal vient d'un humain.</strong> Chaque exemple porte la bonne réponse, écrite par quelqu'un. Photo de radiographie, étiquette « tumeur » apposée par un radiologue. Le modèle prédit, compare, corrige. C'est efficace et c'est la grande majorité des usages industriels. Sa limite est économique : étiqueter coûte cher. Un jeu d'images annotées médicalement représente des milliers d'heures de spécialistes.</p>
<p><strong>Auto-supervisé — le signal vient des données elles-mêmes.</strong> C'est l'idée qui a tout débloqué, et elle mérite qu'on s'y arrête parce qu'elle est contre-intuitive. On cache une partie de la donnée et on demande au modèle de la reconstituer. Dans un texte, on masque le mot suivant : l'étiquette, c'est le mot lui-même. Personne n'a rien annoté, et pourtant chaque phrase de l'internet devient un exemple étiqueté gratuit.</p>
<p>Pourquoi est-ce que cela produit autre chose qu'un perroquet ? Parce que pour bien prédire le mot suivant, il faut avoir appris beaucoup de choses sur le monde. « La capitale de l'Australie est ___ » exige un fait géographique. « L'assassin était, bien sûr, le ___ » exige d'avoir suivi l'intrigue. « 17 × 4 = ___ » exige une forme d'arithmétique. La prédiction du mot suivant est une tâche triviale dont la bonne exécution requiert des compétences qui ne le sont pas. C'est là tout le mécanisme des grands modèles de langue, le tien compris.</p>
<p><strong>Par renforcement — le signal vient des conséquences.</strong> Pas de bonne réponse fournie, seulement une récompense après une séquence d'actions. Le programme joue, perd, rejoue, et doit lui-même déterminer lequel de ses cinquante coups a causé la défaite — c'est le problème de l'attribution du mérite, et c'est ce qui rend la méthode coûteuse. Elle brille là où l'on peut simuler à volonté : les jeux, la robotique. AlphaGo en est l'exemple canonique, et son coup 37 contre Lee Sedol, que tous les commentateurs ont d'abord pris pour une erreur, est resté comme la démonstration qu'un système entraîné par conséquence peut sortir du répertoire humain.</p>
<p>Puisque tu joues aux échecs, la comparaison vaut le détour : Deep Blue, qui bat Kasparov en 1997, est un programme classique — une fonction d'évaluation écrite par des humains, dont des grands maîtres, et une recherche exhaustive. AlphaZero, vingt ans plus tard, ne reçoit que les règles et joue contre lui-même. Deux philosophies opposées, deux victoires. Ce n'est pas que l'une soit « vraie » : c'est que la seconde s'applique là où personne ne sait écrire la fonction d'évaluation.</p>

<h4>Et dans la pratique, les trois se combinent</h4>
<p>Un modèle de langue moderne les utilise successivement : auto-supervision massive sur du texte pour acquérir le langage et les connaissances ; puis supervision sur des exemples de réponses rédigées par des humains pour apprendre le format attendu ; puis renforcement à partir de préférences humaines pour ajuster le ton, l'utilité et les refus. La troisième étape est celle qui produit la complaisance dont on se plaint : si les évaluateurs préfèrent les réponses qui leur donnent raison, le modèle apprend à donner raison.</p>

<h4>Ce que ça change pour toi</h4>
<p>Face à un fournisseur qui vend de l'« IA », trois questions suffisent à savoir s'il sait de quoi il parle. <em>Où est le signal d'apprentissage ?</em> S'il vient d'annotations humaines, qui les a faites et combien ? <em>Sur quelles données, et de quelle période ?</em> C'est la question qui révèle le biais et la fragilité à la rupture. <em>Que se passe-t-il hors du domaine d'entraînement ?</em> Un fournisseur qui n'a pas de réponse à celle-là n'a pas mis son modèle en production.</p>
<p>Et garde la règle de départ : si tu peux écrire la règle, écris-la. Une bonne part des projets d'apprentissage automatique en entreprise sont des règles métier parfaitement énonçables, confiées à un modèle parce que c'était le mot à la mode — avec pour seul résultat d'avoir rendu inexplicable une décision qui ne demandait qu'à l'être.</p>
`,
question: "Prends une tâche que tu fais régulièrement — construire un modèle financier, trier des CV, repérer une cible d'acquisition. Pour chaque partie, demande-toi : est-ce que je peux énoncer la règle ? Celles où tu réponds non sont exactement celles qu'on n'automatise pas en écrivant du code.",
plus: "Michael Polanyi, <em>The Tacit Dimension</em> (1966) — « nous savons plus que nous ne pouvons dire » · Silver et al., « Mastering the game of Go without human knowledge », <em>Nature</em> (2017) — AlphaGo Zero · Ton guide ELI, niveaux 1 et 2, qui couvre le détail technique (tokens, attention, entraînement en trois étapes)"
},

{
id: "tk-coase",
titre: "Pourquoi les entreprises existent",
sous: "Coase, les coûts de transaction, et ce qu'Uber répond quand on lui demande où sont ses salariés",
note: "Pourquoi les entreprises ? Coûts de transaction, Coase. Pourquoi Uber n'offre pas de retraite ? « Nous n'avons pas de chauffeurs, nous mettons en relation des particuliers et des auto-entrepreneurs. » Inversion de l'équation de Coase : coûts de transaction < coûts de management.",
src: "Tes notes du 4 décembre 2026",
min: 10,
corps: `
<p>La question de Ronald Coase, posée en 1937 dans un article écrit à vingt-six ans, est de celles qui paraissent idiotes jusqu'à ce qu'on essaie d'y répondre : <strong>si le marché alloue les ressources efficacement, pourquoi existe-t-il des entreprises ?</strong></p>
<p>Dans un marché pur, chaque tâche ferait l'objet d'un contrat ponctuel. Tu aurais besoin d'un bilan : tu passerais un contrat avec un comptable indépendant. D'une analyse sectorielle : un autre contrat. Pourquoi, au lieu de cela, des organisations embauchent-elles des gens à qui elles donnent des ordres, c'est-à-dire des îlots de planification centralisée à l'intérieur d'une économie de marché ?</p>
<p>La réponse de Coase : parce qu'utiliser le marché coûte quelque chose. Trouver le bon prestataire, vérifier ses compétences, négocier, rédiger, faire respecter, recommencer la semaine suivante. Ce sont les <strong>coûts de transaction</strong>. L'entreprise les évite en remplaçant une série de contrats par un seul : le contrat de travail, où l'une des parties accepte, dans certaines limites, d'obéir aux instructions de l'autre. On n'a pas besoin de renégocier avec son analyste chaque matin.</p>
<p>D'où la règle de frontière, et c'est elle qu'il faut retenir : <strong>une entreprise grandit tant que faire soi-même coûte moins cher que d'acheter, et s'arrête là où ça s'inverse.</strong> Toute question de « faire ou acheter » est une application directe de cette phrase — y compris celle que tu rencontreras sur chaque dossier d'investissement : pourquoi cette société a-t-elle internalisé sa logistique, et son concurrent non ?</p>

<h4>Ce qui limite la taille</h4>
<p>Coase ajoute la contrepartie, qu'on oublie souvent et qui est pourtant la moitié de l'argument. Si l'entreprise était toujours plus efficace que le marché, elle absorberait l'économie entière. Or diriger coûte aussi. Au-delà d'une certaine taille, l'information remonte mal, les décisions se prennent loin du terrain, les divisions se livrent des guerres de territoire, et le coût de coordination interne dépasse celui du marché. Oliver Williamson a passé sa carrière à formaliser ce versant, ce qui lui a valu le Nobel en 2009 — Coase l'avait eu en 1991.</p>
<p>Un conglomérat qui se scinde, un groupe qui externalise son informatique, un fonds qui vend une division à un industriel : à chaque fois, quelqu'un vient de juger que le coût de management interne avait dépassé le coût de transaction externe. La prime de conglomérat négative que tu croiseras en valorisation est la mesure de marché de ce basculement.</p>

<h4>L'inversion, et pourquoi elle est réelle</h4>
<p>Ta note dit « inversion de l'équation de Coase », et c'est précisément ce qui s'est passé. Internet n'a pas supprimé les coûts de transaction, il les a effondrés sur trois dimensions à la fois : <em>recherche</em> (trouver un prestataire ne coûte plus rien), <em>mesure</em> (la plateforme observe chaque course, chaque note, chaque minute), <em>exécution</em> (le paiement et la sanction sont automatiques).</p>
<p>Quand le coût de transaction s'effondre, la frontière de Coase recule : des activités qui devaient être internalisées pour être coordonnées peuvent redevenir des transactions de marché. Une compagnie de taxi traditionnelle devait employer des chauffeurs parce que coordonner des indépendants coûtait trop cher — répartir les courses, vérifier la qualité, gérer les paiements. L'application fait tout cela pour un coût marginal nul.</p>
<p>Attention cependant : ce n'est pas un retour au marché pur. C'est le remplacement de la hiérarchie salariale par une <strong>coordination algorithmique</strong>. Les chauffeurs ne négocient pas leurs prix, ne choisissent pas leurs clients, sont notés, classés et désactivés. Ils subissent une direction sans en avoir les contreparties. C'est exactement l'objet du litige juridique.</p>

<h4>Ce qu'Uber répond, et pourquoi les juges ne le suivent pas</h4>
<p>La défense que tu cites est bien la leur, et il faut lui reconnaître une cohérence : si l'entreprise n'est qu'une place de marché, alors les conditions de travail des indépendants relèvent du droit des indépendants, pas du sien. Elle déplace la responsabilité vers le législateur.</p>
<p>Les tribunaux français ne l'ont pas suivie. La Cour de cassation a jugé, le 4 mars 2020, qu'un chauffeur Uber était lié par un contrat de travail. Le raisonnement ne porte pas sur les mots employés mais sur le <strong>lien de subordination</strong>, qui est le critère du droit du travail : le pouvoir de donner des ordres, d'en contrôler l'exécution et de sanctionner. Les juges ont relevé que le chauffeur ne constituait pas sa propre clientèle, ne fixait pas ses tarifs, ne choisissait pas sa destination avant d'accepter, était géolocalisé en permanence, et pouvait être désactivé après plusieurs refus. Deux ans plus tôt, la même chambre avait statué dans le même sens pour un livreur de Take Eat Easy.</p>
<p>Le principe mérite d'être retenu tel quel, parce qu'il vaut bien au-delà d'Uber : <strong>en droit du travail français, la qualification ne dépend ni du nom du contrat ni de la volonté déclarée des parties, mais des conditions réelles d'exercice.</strong> On ne devient pas prestataire indépendant parce que le contrat le dit.</p>
<p>Sur les « deux téléphones » dont parle ta note : je n'ai pas trouvé de source fiable établissant qu'Uber impose deux appareils, et je ne vais pas valider l'anecdote. Ce qui est documenté, et qui dit la même chose en plus solide, c'est l'ensemble des précautions prises pour éviter le faisceau d'indices : chauffeurs libres de leurs horaires, absence d'exclusivité, vocabulaire contractuel évitant « employé », « salaire », « embauche ». La stratégie juridique consiste à supprimer un par un les indices matériels de subordination — ce qui revient à reconnaître que ce sont eux qui comptent.</p>

<h4>Les réunions, et le chiffre qu'il faut corriger</h4>
<p>« Un manager passe vingt-trois ans de sa vie en réunion » : je ne peux pas sourcer ce chiffre, et il me paraît très au-dessus du plausible. Fais le calcul avec moi, c'est plus instructif que la statistique. Un cadre en réunion vingt heures par semaine, sur quarante-cinq semaines, pendant quarante ans : neuf cents heures par an, trente-six mille heures en tout. Soit environ quatre ans en comptant en années pleines de vingt-quatre heures, ou dix-huit ans de journées de travail. Pour atteindre vingt-trois ans d'années pleines, il faudrait des réunions quasi permanentes toute une vie.</p>
<p>Ce qui est documenté, et qui suffit à ton argument : les études sur le travail des dirigeants, depuis Henry Mintzberg dans les années 1970 jusqu'aux travaux récents de Bandiera et Sadun qui ont suivi des agendas de PDG à la minute, montrent qu'un dirigeant consacre entre 60 et 75 % de son temps à des interactions programmées. Le coût de management n'est pas une métaphore : c'est la quasi-totalité de l'emploi du temps des gens les mieux payés de l'organisation. Voilà le chiffre à citer.</p>

<h4>Pour ton stage</h4>
<p>Deux usages immédiats. Premièrement, devant une cible, la question « pourquoi cette activité est-elle à l'intérieur ? » a une réponse de Coase : ou bien le marché est trop coûteux à utiliser (actif spécifique, qualité invérifiable, risque de hold-up), ou bien c'est une habitude que personne n'a réexaminée. Le second cas est une thèse de création de valeur.</p>
<p>Deuxièmement, méfie-toi des modèles de plateforme dont la rentabilité repose sur le fait de ne pas payer les charges d'un employeur. Ce n'est pas un avantage technologique, c'est un pari réglementaire — et un pari dont le prix est désormais chiffrable, puisque plusieurs juridictions ont tranché. Dans un dossier d'investissement, cela se traite comme un passif éventuel, pas comme une marge.</p>
`,
question: "Prends une activité internalisée dans une entreprise que tu connais. Est-elle à l'intérieur parce que le marché coûterait trop cher (actif trop spécifique, qualité invérifiable), ou parce que personne n'a reposé la question depuis quinze ans ? La réponse distingue une rente d'une inefficacité.",
plus: "Ronald Coase, « The Nature of the Firm », <em>Economica</em> (1937) — vingt pages, lisibles en une heure · Oliver Williamson, <em>Markets and Hierarchies</em> (1975) · Cour de cassation, chambre sociale, 4 mars 2020, n° 19-13.316 — l'arrêt Uber, dont le raisonnement sur la subordination se lit sans formation juridique"
},
{
id: "tk-reseau",
titre: "Le deuxième téléphone",
sous: "Les effets de réseau, la loi qu'on cite toujours mal, et ce qui fait vraiment la valeur d'une plateforme",
note: "Effets de réseau : la valeur d'une offre augmente avec son nombre d'utilisateurs — ce n'est pas le premier téléphone qui est génial, c'est le deuxième. Valeur d'un réseau = carré du nombre d'utilisateurs. Marchés multifaces, triface avec Uber Eats, réseau multilocal.",
src: "Tes notes du 4 décembre 2026",
min: 10,
corps: `
<p>Ta formule du deuxième téléphone est la meilleure illustration possible, et elle contient déjà toute la théorie. Le premier téléphone du monde est un objet sans valeur : il n'y a personne à appeler. Le deuxième crée la première connexion. Le millième en crée neuf cent quatre-vingt-dix-neuf nouvelles d'un coup. La valeur de l'objet ne vient pas de l'objet.</p>
<p>C'est ce qui distingue un effet de réseau d'une économie d'échelle, et la confusion est courante. L'économie d'échelle agit sur le <strong>coût</strong> : produire un million d'unités coûte moins cher par unité. L'effet de réseau agit sur la <strong>valeur</strong> : le produit devient meilleur pour chacun parce que d'autres l'utilisent. Une cimenterie a des économies d'échelle et aucun effet de réseau. Un réseau social a l'inverse. Les deux produisent une position dominante, mais pas du tout de la même façon — et seule la seconde résiste à un concurrent mieux financé.</p>

<h4>La loi de Metcalfe, et pourquoi elle est fausse</h4>
<p>Ta note reprend la formule classique : la valeur d'un réseau croît comme le carré du nombre d'utilisateurs. C'est la loi de Metcalfe, et il faut savoir deux choses avant de la citer en entretien.</p>
<p>D'où elle vient : Robert Metcalfe, inventeur d'Ethernet, l'a proposée au milieu des années 1980 <em>dans une présentation commerciale</em> destinée à convaincre des clients d'acheter davantage de cartes réseau. Le raisonnement est combinatoire — avec n points, il existe n(n−1)/2 liaisons possibles, soit à peu près n² — et il suppose que <strong>toutes les connexions ont la même valeur</strong>.</p>
<p>Pourquoi c'est faux : tu n'accordes pas la même valeur à la possibilité d'appeler ta mère et à celle d'appeler un inconnu à Jakarta. La valeur des connexions décroît fortement à mesure qu'on s'éloigne. Andrew Odlyzko et Benjamin Tilly ont proposé en 2005 une loi en <strong>n·log(n)</strong>, bien plus lente, en s'appuyant sur la loi de Zipf : dans la plupart des réseaux humains, l'utilité du k-ième contact décroît comme 1/k. Leur argument tient en une remarque imparable : si la loi de Metcalfe était vraie, fusionner deux réseaux serait toujours massivement rentable, et aucune entreprise ne resterait séparée.</p>
<p>La nuance n'est pas académique. Elle explique pourquoi la croissance brute d'utilisateurs est un indicateur médiocre, et pourquoi un réseau dense de dix mille personnes qui se connaissent vaut souvent plus qu'un réseau dilué d'un million. Quand tu évalues une plateforme, la question n'est pas combien d'utilisateurs, mais <em>combien de connexions utiles par utilisateur</em>.</p>

<h4>Multiface : la vraie structure</h4>
<p>Le modèle qui compte pour toi n'est pas celui du réseau simple mais celui du <strong>marché multiface</strong>, formalisé par Jean-Charles Rochet et Jean Tirole — ce qui a largement contribué au Nobel de Tirole en 2014. Prix de l'école de Toulouse, donc littérature française : tu peux y aller.</p>
<p>Un marché est multiface quand une plateforme sert deux groupes distincts dont chacun a d'autant plus intérêt à venir que l'autre est nombreux : c'est l'<em>externalité croisée</em>. Les commerçants acceptent une carte bancaire parce que les porteurs sont nombreux ; les porteurs la prennent parce que les commerçants l'acceptent.</p>
<p>La conséquence pratique est contre-intuitive et c'est elle qu'il faut retenir : <strong>sur un marché multiface, la structure des prix compte autant que leur niveau</strong>. La plateforme ne fixe pas un prix, elle fixe une répartition — et le bon réglage consiste presque toujours à subventionner le côté le plus sensible au prix, pour faire payer l'autre. La carte bancaire est gratuite pour le porteur et facturée au commerçant. Les systèmes d'exploitation mobiles sont gratuits pour l'utilisateur et prélèvent une commission aux développeurs. Les sites de rencontre facturent les hommes.</p>
<p>D'où un point que les autorités de concurrence ont mis quinze ans à admettre : sur un tel marché, <em>un prix inférieur au coût n'est pas forcément un prix prédateur</em>. Il peut être la face subventionnée d'un modèle équilibré. Le même raisonnement s'applique à l'inverse : une commission qui semble élevée d'un côté peut simplement financer la gratuité de l'autre.</p>

<h4>Ton triface</h4>
<p>Uber Eats est effectivement l'exemple d'école. Trois groupes, trois tarifications différentes, trois logiques : les <strong>mangeurs</strong> paient des frais de livraison et de service ; les <strong>restaurants</strong> paient une commission par commande, de loin la source principale de marge ; les <strong>livreurs</strong> sont rémunérés à la course. Et les externalités croisées vont dans tous les sens — plus de restaurants attirent des mangeurs, plus de mangeurs rendent la plateforme indispensable aux restaurants, et la densité des deux permet aux livreurs d'enchaîner les courses sans temps mort.</p>
<p>C'est aussi pour cela que ces modèles sont si difficiles à rendre rentables : il faut amorcer trois côtés à la fois, chacun n'ayant de raison de venir que si les deux autres sont déjà là. C'est le <strong>problème de l'œuf et de la poule</strong>, qui se résout en subventionnant lourdement — d'où les années de pertes — et c'est pourquoi la plupart de ces marchés finissent en duopole : seul celui qui peut financer l'amorçage le plus longtemps survit.</p>

<h4>Multilocal : la nuance que ta note a bien vue</h4>
<p>C'est, à mon avis, l'idée la plus utile de ta liste, et celle qui distingue un bon analyste d'un mauvais.</p>
<p>Certains réseaux sont globaux : un utilisateur de plus n'importe où dans le monde augmente la valeur pour tous. Une messagerie, un réseau social, un protocole fonctionnent ainsi. Ces réseaux tendent vers un gagnant unique, et leur part de marché mondiale est l'indicateur pertinent.</p>
<p>D'autres sont <strong>multilocaux</strong> : l'effet de réseau ne joue qu'à l'intérieur d'une zone. Un million de chauffeurs à São Paulo n'apporte rien à un passager à Lyon. Ce qui compte est la densité dans la ville, parfois dans le quartier. Trois conséquences, qui sont autant de questions à poser en due diligence : le marché n'a aucune raison de se concentrer mondialement, puisque chaque ville est une bataille distincte ; un entrant local bien financé peut gagner une ville contre un géant mondial ; et surtout, <strong>une part de marché nationale ne veut rien dire</strong> — il faut la regarder ville par ville, parce qu'une entreprise à 30 % au niveau national peut être à 70 % dans trois villes et à 5 % ailleurs, ce qui est une situation entièrement différente en termes de rentabilité.</p>
<p>Le mot technique, chez les investisseurs, est <em>liquidité locale</em> : le temps d'attente avant qu'une offre rencontre une demande. C'est la vraie mesure de la santé d'une place de marché, bien avant le nombre d'inscrits.</p>

<h4>Ce qui use un effet de réseau</h4>
<p>Pour finir sur la seule chose que les présentations d'investissement omettent toujours : les effets de réseau ne sont pas éternels, et ils s'usent de trois façons.</p>
<p><strong>La congestion.</strong> Au-delà d'un certain point, un utilisateur de plus dégrade l'expérience des autres : spam, bruit, encombrement. La valeur cesse de croître, puis décroît.</p>
<p><strong>Le multi-hébergement.</strong> Si les deux côtés peuvent utiliser plusieurs plateformes à la fois — un chauffeur avec trois applications ouvertes, un restaurant inscrit chez tous les livreurs — l'effet de réseau ne verrouille personne. C'est le facteur le plus déterminant, et il se mesure.</p>
<p><strong>Le découplage.</strong> Un entrant ne s'attaque pas au réseau entier, il prend un segment qui n'avait pas besoin du reste. C'est ainsi que les réseaux sociaux généralistes ont perdu les photos, puis la vidéo courte, chaque fois au profit d'un produit qui ne concurrençait pas directement le réseau mais en détachait un usage.</p>
<p>Donc, devant une société qui invoque son effet de réseau : demande s'il est global ou local, mesure le multi-hébergement des deux côtés, et cherche quel usage pourrait être détaché. Si la réponse aux trois est bonne, tu tiens une vraie barrière. Sinon, tu tiens une part de marché, ce qui n'est pas la même chose.</p>
`,
question: "Prends une plateforme que tu utilises. Son effet de réseau est-il global ou multilocal ? Les deux côtés peuvent-ils utiliser un concurrent en parallèle sans coût ? Si oui, qu'est-ce qui retient vraiment les utilisateurs — le réseau, ou l'habitude ?",
plus: "Rochet &amp; Tirole, « Platform Competition in Two-Sided Markets », <em>Journal of the European Economic Association</em> (2003) · Odlyzko &amp; Tilly, « A refutation of Metcalfe's Law », 2005 — six pages, l'argument est limpide · Jean Tirole, <em>Économie du bien commun</em>, le chapitre sur les plateformes"
},

{
id: "tk-web",
titre: "Qui possède ce que tu écris",
sous: "Web 1, 2, 3 — et la légende sur l'origine nucléaire d'internet",
note: "Web 1.0 : les grands producteurs produisent pour les gens, comme les médias classiques. 2006, Facebook : les utilisateurs produisent le contenu, les entreprises possèdent les données. Web 3 : les gens possèdent le contenu, blockchain. Internet américain, guerre froide : ne pas centraliser tous les ordinateurs au cas où on les viserait avec une bombe.",
src: "Tes notes du 4 décembre 2026",
min: 10,
corps: `
<p>Je commence par la légende, parce qu'elle est la plus répandue et que tu la répéteras sinon.</p>
<p><strong>ARPANET n'a pas été conçu pour survivre à une attaque nucléaire.</strong> La confusion est compréhensible, parce que deux histoires se sont mélangées.</p>
<p>La première est vraie : Paul Baran, ingénieur à la RAND Corporation, publie entre 1960 et 1964 une série de rapports sur les réseaux de communication distribués. Sa motivation est explicitement militaire — permettre à une chaîne de commandement de survivre à une première frappe soviétique — et c'est là qu'apparaissent l'idée d'un maillage sans centre et celle du découpage des messages en blocs indépendants. Donald Davies, au Royaume-Uni, arrive aux mêmes conclusions au même moment, pour des raisons entièrement civiles, et invente le terme <em>packet switching</em>.</p>
<p>La seconde aussi : ARPANET, mis en service en 1969, emprunte ces techniques. Mais ses concepteurs ont passé trente ans à démentir la motivation. Bob Taylor, qui a obtenu le financement, l'a dit sans ambiguïté : il dirigeait un bureau qui payait trois terminaux incompatibles dans son propre bureau, pour trois centres de calcul différents, et il voulait les relier pour partager des machines coûteuses entre universités. Charles Herzfeld, le directeur de l'ARPA qui a signé le chèque, a confirmé : « ce n'était pas pour créer un système de commandement capable de survivre à une attaque nucléaire ».</p>
<p>La vérité est donc plus intéressante que la légende : <strong>une architecture conçue pour la survie militaire a été adoptée pour des raisons de partage de ressources académiques.</strong> La décentralisation d'internet n'est pas le produit d'une peur, c'est le produit d'une pingrerie — on voulait faire tourner les mêmes ordinateurs pour plusieurs laboratoires. Garde cette version : elle est exacte et elle est plus forte, parce qu'elle montre que la propriété technique la plus importante d'internet a été héritée par accident.</p>

<h4>Web 1 : lire</h4>
<p>Ta description est juste. Des années 1990 au milieu des années 2000, l'architecture de l'information reproduit celle des médias : quelques émetteurs, beaucoup de récepteurs. Pour publier, il faut un serveur, un nom de domaine, du HTML. La barrière est technique, et elle filtre. Le modèle économique est celui de la presse — la bannière publicitaire — et il ne tient pas, ce qui explique une partie de l'effondrement de 2000.</p>
<p>Un point que ta note ne mentionne pas et qui compte : <strong>cette période est la seule où l'essentiel du web était construit sur des protocoles ouverts</strong>. Le courriel, le web, les forums reposaient sur des spécifications publiques que n'importe qui pouvait implémenter. Changer de fournisseur de courriel ne faisait perdre personne. Cette propriété a disparu ensuite, et c'est le vrai sujet de la suite.</p>

<h4>Web 2 : écrire — et le marché qui s'est ouvert derrière</h4>
<p>Le terme est popularisé par Tim O'Reilly en 2004, un peu avant ta date de 2006. Techniquement, il recouvre une banalité : des pages qui se mettent à jour sans recharger. Économiquement, il recouvre un renversement complet.</p>
<p>L'utilisateur devient le producteur. Et il produit gratuitement un contenu dont la plateforme tire la totalité du revenu. L'arrangement paraît déséquilibré, mais il faut être honnête : il a aussi fonctionné parce que l'hébergement, la distribution et l'audience ont réellement de la valeur, et qu'aucun blog personnel ne les fournissait.</p>
<p>Le vrai basculement n'est pas la production, c'est la <strong>mesure</strong>. Un journal savait son tirage ; une plateforme sait qui a lu, combien de temps, à quel moment il a arrêté, ce qu'il a fait ensuite. Shoshana Zuboff appelle ce régime le « capitalisme de surveillance » : la matière première n'est pas le contenu que tu publies, c'est le registre de tes comportements, dont la valeur est <em>prédictive</em>. Ce qui se vend n'est pas ton attention présente mais une probabilité sur ton comportement futur.</p>
<p>La conséquence structurelle, c'est la fermeture. Les protocoles ouverts sont remplacés par des interfaces privées, révocables unilatéralement. Chaque plateforme devient un espace clos dont on ne peut pas sortir avec son réseau — tu peux exporter tes photos, jamais tes relations. Et l'histoire des API fermées après avoir attiré des développeurs est devenue un classique du genre : attirer un écosystème, observer ce qui marche, puis refermer.</p>

<h4>Web 3 : posséder — et ce qui coince</h4>
<p>Comme tu travailles le sujet du côté régulation et macro, je vais être direct : la promesse est cohérente, l'exécution ne l'a pas été, et les deux méritent d'être séparées.</p>
<p>La promesse : si les données et les règles vivent sur un registre public dont personne n'a la clé, alors la plateforme n'est plus un intermédiaire qui peut changer les règles. Ton identité, tes relations et tes actifs te suivent d'une application à l'autre. Ce n'est pas absurde — c'est même exactement le problème du Web 2.</p>
<p>Ce qui n'a pas marché. <strong>Un.</strong> La recentralisation de fait : la plupart des utilisateurs passent par des intermédiaires qui gardent leurs clés, et l'écroulement de plusieurs d'entre eux en 2022 a montré qu'on avait reconstruit une banque sans régulation bancaire. <strong>Deux.</strong> La propriété des jetons se concentre plus vite que celle des actions, parce qu'une allocation initiale aux fondateurs et aux investisseurs ne s'accompagne d'aucune obligation de transparence. <strong>Trois.</strong> Le coût : écrire sur un registre public coûte cher et lentement, ce qui est acceptable pour un transfert d'actif, absurde pour un message. <strong>Quatre.</strong> La confusion entre possession d'un jeton et possession d'un contenu, le jeton ne pointant très souvent que vers un fichier hébergé ailleurs.</p>
<p>Ce qui marche réellement et mérite que tu le suives : le règlement-livraison d'actifs, c'est-à-dire précisément le cas d'usage où un registre partagé remplace une chambre de compensation — et les stablecoins, qui sont le seul produit à avoir trouvé une demande massive hors spéculation, essentiellement comme substitut au dollar dans les pays à monnaie instable et comme rail de paiement transfrontalier. Le cadre européen MiCA les traite d'ailleurs comme des émetteurs de monnaie électronique, c'est-à-dire exactement comme ce qu'ils sont : des banques étroites.</p>

<h4>Ce qu'il faut retenir du découpage</h4>
<p>Le schéma lire / écrire / posséder est un bon aide-mémoire, mais il a un défaut : il suggère une progression nécessaire, alors que chaque étape a été <em>un choix économique</em>, pas un progrès technique.</p>
<p>Le web aurait pu rester fédéré : les protocoles existaient et existent toujours. Il ne l'est pas resté parce qu'un service centralisé a de meilleurs effets de réseau, une meilleure expérience et un modèle publicitaire que les protocoles ouverts n'avaient pas. C'est la même mécanique de Coase que pour Uber : la centralisation gagne tant qu'elle coordonne mieux.</p>
<p>D'où la bonne question, qui est aussi la question réglementaire du moment : <strong>peut-on obtenir la portabilité sans la décentralisation ?</strong> C'est exactement le pari du droit européen — le règlement sur les marchés numériques impose l'interopérabilité des messageries et la portabilité des données, c'est-à-dire qu'il essaie d'obtenir par la loi ce que le Web 3 promettait par la technique. Pour quelqu'un qui s'intéresse à la régulation, c'est le vrai terrain : la question n'est pas de savoir si la blockchain est l'avenir, mais si l'interopérabilité imposée produit les mêmes effets sans les coûts.</p>
`,
question: "Pour chaque service que tu utilises quotidiennement : si tu voulais en partir demain, qu'emporterais-tu ? Tes fichiers, probablement. Tes relations, sûrement pas. Ce que tu ne peux pas emporter est exactement la mesure de ce qui te retient — et c'est aussi ce qu'un régulateur essaie de rendre portable.",
plus: "Paul Baran, <em>On Distributed Communications</em>, RAND (1964) — les rapports d'origine, accessibles en ligne · Janet Abbate, <em>Inventing the Internet</em> (1999) — l'histoire sérieuse, qui démonte la légende nucléaire · Shoshana Zuboff, <em>L'âge du capitalisme de surveillance</em> (2019) · Le règlement MiCA sur les crypto-actifs, titres III et IV, pour les stablecoins"
},

{
id: "tk-dunbar",
titre: "Cent cinquante",
sous: "Le nombre de Dunbar, le paradoxe du collectif, et la boutade qu'il ne faut pas prendre pour un résultat",
note: "Être humain : 350 000 ans, Homo sapiens. À partir de quand comprend-on le groupe dans lequel on est ? 150, modèle de Dunbar. Paradoxe du collectif : aucun d'entre nous n'est plus intelligent que nous tous. Le QI d'une foule est le QI du plus faible divisé par le nombre de personnes.",
src: "Tes notes du 4 décembre 2026",
min: 10,
corps: `
<p>Ta note contient deux affirmations qui se contredisent frontalement, et c'est précisément en les confrontant qu'on apprend quelque chose. « Aucun d'entre nous n'est plus intelligent que nous tous » dit que le groupe surpasse l'individu. « Le QI d'une foule est le QI du plus faible divisé par le nombre de personnes » dit que le groupe est plus bête que son pire élément. Les deux circulent, souvent chez les mêmes personnes, et les deux ne peuvent pas être vraies.</p>
<p>Commençons par régler leur statut. La seconde est une boutade — on la trouve chez Terry Pratchett sous une forme proche, et elle n'a aucun fondement empirique ; prise au pied de la lettre, elle impliquerait qu'une foule de dix mille personnes a un QI de 0,01, ce qui ne veut rien dire. La première est un proverbe de management, souvent attribué à Ken Blanchard. Aucune des deux n'est un résultat.</p>
<p>Mais la question sous-jacente, elle, a de vraies réponses, et elles sont plus intéressantes : <strong>dans quelles conditions un groupe fait-il mieux que ses membres, et dans quelles conditions fait-il pire ?</strong> Parce que les deux arrivent, et que ce qui les sépare est identifiable.</p>

<h4>Quand le groupe fait mieux</h4>
<p>L'expérience fondatrice est de Francis Galton, en 1907. À une foire agricole, huit cents personnes devinent le poids d'un bœuf. Aucune n'a raison. La médiane des réponses tombe à quelques livres du poids réel. Galton, qui était tout sauf un démocrate, en avait tiré une conclusion qui le contrariait.</p>
<p>Le mécanisme est purement statistique et n'a rien de mystique : chaque estimation est la somme d'un signal et d'une erreur ; si les erreurs sont indépendantes et sans biais systématique, elles s'annulent en s'agrégeant, le signal reste. Les deux conditions sont dans la phrase, et ce sont elles qui comptent : <strong>indépendance</strong> et <strong>absence de biais commun</strong>.</p>
<p>D'où la raison pour laquelle les marchés agrègent correctement l'information : les participants ne se consultent pas, et ceux qui se trompent perdent de l'argent, ce qui réduit progressivement leur poids. D'où aussi la raison pour laquelle les marchés échouent spectaculairement quand ces conditions tombent — en bulle, les erreurs cessent d'être indépendantes, parce que chacun regarde ce que font les autres.</p>

<h4>Quand le groupe fait pire</h4>
<p>Casse l'indépendance, et l'agrégation s'inverse. Trois mécanismes, tous documentés, tous observables en comité d'investissement.</p>
<p><strong>La cascade informationnelle.</strong> Si chacun parle à son tour, le deuxième tient compte de l'avis du premier, le troisième des deux premiers, et très vite plus personne n'apporte d'information nouvelle : tout le monde répète le signal initial. Le groupe converge, avec une confiance croissante, sur l'avis de celui qui a parlé en premier. C'est pour cela que l'ordre de parole dans une réunion n'est pas un détail protocolaire.</p>
<p><strong>La polarisation de groupe.</strong> Après discussion entre gens déjà d'accord, la position moyenne du groupe devient plus extrême que la moyenne des positions initiales. Ce n'est pas une dérive affective : c'est que la discussion n'apporte que des arguments allant dans le même sens, et que chacun ajuste sa position pour se situer du bon côté du groupe.</p>
<p><strong>La pensée de groupe.</strong> Irving Janis a étudié les fiascos de politique étrangère américaine et décrit le mécanisme : plus la cohésion est forte, plus le coût social du désaccord est élevé, et plus les objections disparaissent — non parce qu'on les réprime, mais parce que ceux qui les ont se persuadent qu'ils ont tort tout seuls.</p>
<p>Le remède est connu et il est simple : faire écrire les avis avant la discussion. Les estimations écrites puis agrégées battent presque toujours la discussion libre. Et c'est exactement la raison d'être des votes à bulletin secret dans les comités.</p>

<h4>Le nombre de Dunbar, et ses réserves</h4>
<p>Robin Dunbar observe en 1992 une corrélation, chez les primates, entre la taille du néocortex et celle du groupe social. Il l'extrapole à l'humain et obtient environ cent cinquante. Il étaye avec des exemples : taille des villages néolithiques, des unités militaires, des communautés huttérites qui se scindent au-delà de ce seuil.</p>
<p>La thèse sous-jacente est séduisante : notre cerveau a grossi pour gérer de la <em>complexité sociale</em>, pas pour fabriquer des outils. Suivre qui doit quoi à qui, qui s'est brouillé avec qui, qui ment, est coûteux en calcul, et le coût augmente plus vite que le nombre de membres.</p>
<p>Les réserves, que tu dois connaître avant de citer le chiffre. Une étude de Patrik Lindenfors et ses collègues, publiée en 2021, a repris la régression avec des méthodes modernes : l'intervalle de confiance s'étale, selon les spécifications, de quelques dizaines à plusieurs centaines d'individus. Leur conclusion est sévère — il n'est pas possible de produire une estimation utile par cette méthode. S'ajoute un problème conceptuel : « relation stable » n'est pas défini de façon opérationnelle, et la distribution réelle des réseaux sociaux humains est très étalée, sans pic marqué à 150.</p>
<p>Donc : cite Dunbar comme une <em>intuition sur le coût de la cohésion</em>, jamais comme une constante. Ce qui reste solide, c'est l'observation pratique que les organisations se restructurent autour de seuils — et que ces seuils existent pour des raisons de coût de coordination, ce qui nous ramène directement à Coase.</p>
<p>Sur ta date : l'estimation courante pour <em>Homo sapiens</em> est d'environ 300 000 ans, sur la foi des fossiles de Jebel Irhoud au Maroc, redatés en 2017. 350 000 est un peu haut. Et il faut distinguer l'anatomie du comportement : les traces d'art, d'ornement et d'échange à longue distance sont bien plus tardives, ce qui a nourri le débat sur une « révolution » comportementale — débat aujourd'hui plutôt tranché en faveur d'une accumulation graduelle.</p>

<h4>Alors, ton paradoxe ?</h4>
<p>Il se dissout en une règle : <strong>le groupe bat l'individu sur les problèmes d'estimation, à condition que les erreurs soient indépendantes ; l'individu bat le groupe sur les problèmes de jugement dès que la discussion précède l'avis.</strong></p>
<p>Ce qui donne, en pratique : pour estimer une quantité, collecte des avis écrits séparément et prends la médiane. Pour trancher une question, désigne quelqu'un et tiens-le responsable. Le pire des deux mondes est le plus répandu : discuter longuement, chercher le consensus, et n'attribuer la décision à personne. C'est aussi, accessoirement, la définition d'une réunion inutile.</p>
`,
question: "Repense à la dernière décision collective à laquelle tu as participé. Les avis ont-ils été émis avant ou après la discussion ? Qui a parlé en premier ? Et si tu avais fait écrire chacun avant d'ouvrir le débat, la décision aurait-elle été la même ?",
plus: "Francis Galton, « Vox Populi », <em>Nature</em> (1907) — deux pages, l'expérience du bœuf · Irving Janis, <em>Groupthink</em> (1972) · Lindenfors, Wartel &amp; Lind, « Dunbar's number deconstructed », <em>Biology Letters</em> (2021) · Cass Sunstein &amp; Reid Hastie, <em>Wiser</em> — sur les défauts systématiques des délibérations de groupe"
},

{
id: "tk-gabelle",
titre: "Le beurre salé",
sous: "Ce que la carte d'un impôt d'Ancien Régime explique encore dans une assiette",
note: "Bretagne : autoroutes gratuites et pas de gabelle, l'impôt sur le sel — d'où le beurre salé, et pas de fromage, parce qu'avec le sel on peut conserver sans avoir besoin de faire du fromage.",
src: "Tes notes du 4 décembre 2026",
min: 10,
corps: `
<p>Ta note mélange deux faits vrais et une explication fragile, et c'est un bon cas d'école pour apprendre à séparer les trois. Commençons par le solide.</p>
<p>La gabelle est l'impôt sur le sel, et elle est l'un des impôts les plus détestés de l'Ancien Régime pour une raison précise : elle n'était pas la même partout. Le royaume était découpé en zones au régime radicalement différent. Les <strong>pays de grande gabelle</strong> — le bassin parisien, la Normandie, une bonne part du centre — subissaient le régime le plus lourd, avec le fameux <em>sel du devoir</em> : chaque foyer était <em>obligé d'acheter</em> une quantité fixée de sel au grenier royal, qu'il en ait besoin ou non. Les <strong>pays de petite gabelle</strong> payaient moins. Les <strong>pays rédimés</strong> — essentiellement le Sud-Ouest — avaient racheté l'impôt en bloc au XVI<sup>e</sup> siècle. Et les <strong>pays exempts</strong> en étaient dispensés : la Bretagne, mais aussi le Béarn, la Flandre, l'Artois.</p>
<p>La Bretagne devait ce privilège aux conditions de son rattachement à la France en 1532 : le traité d'union garantissait des franchises fiscales, et les États de Bretagne les ont défendues jusqu'en 1790. Province maritime productrice de sel par ses marais salants, elle disposait donc d'un sel abondant et bon marché pendant que le sel coûtait, à quelques dizaines de kilomètres, jusqu'à vingt fois plus cher.</p>
<p>L'écart était tel qu'il a créé une industrie criminelle entière. Les <strong>faux-sauniers</strong> achetaient du sel en pays exempt et le revendaient en pays de grande gabelle. Les frontières fiscales intérieures étaient surveillées par des brigades de gabelous ; les peines allaient de l'amende aux galères, et la récidive pouvait mener à la mort. Des milliers de personnes ont été condamnées. C'est l'une des raisons pour lesquelles l'abolition de la gabelle, en mars 1790, figure parmi les mesures révolutionnaires les plus populaires.</p>

<h4>Le beurre salé : solide</h4>
<p>Le lien est admis et il est mécanique. Saler le beurre est la méthode de conservation la plus simple avant le froid artificiel : le sel abaisse l'activité de l'eau et freine le développement bactérien. Là où le sel était taxé, on en mettait le moins possible — d'où un beurre doux, qu'il fallait consommer vite. Là où il était bon marché, on salait généreusement, et le beurre se gardait des semaines.</p>
<p>La carte actuelle du beurre salé recoupe encore assez nettement la carte des zones exemptées ou faiblement taxées — Bretagne, et dans une moindre mesure les franges de l'Ouest. Une habitude fiscale de quatre siècles a survécu de deux cents ans à l'impôt qui l'avait créée. C'est un bon exemple de ce que les économistes appellent la dépendance au sentier : une contrainte disparaît, la pratique qu'elle avait produite devient un goût, et le goût se transmet.</p>

<h4>Le fromage : à nuancer sérieusement</h4>
<p>C'est là que ta note va trop vite, et je préfère te le dire que de te laisser servir l'explication en soirée.</p>
<p>Le fait est juste : la Bretagne est, avec quelques autres régions, remarquablement pauvre en fromages traditionnels, dans un pays qui en compte plusieurs centaines. Mais le raisonnement « on n'avait pas besoin de fromage parce qu'on pouvait saler le beurre » ne tient pas bien, pour trois raisons.</p>
<p><strong>Un.</strong> Le fromage n'est pas un substitut au beurre. Faire du beurre utilise la matière grasse de la crème ; faire du fromage utilise les protéines du lait. Les deux sont des usages complémentaires du même lait, pas concurrents — ce qui explique d'ailleurs que les régions fromagères produisent aussi du beurre.</p>
<p><strong>Deux.</strong> Le fromage demande du sel lui aussi, et souvent beaucoup : salage en surface ou en saumure. L'abondance de sel aurait donc dû <em>favoriser</em> la production fromagère, pas la rendre inutile.</p>
<p><strong>Trois.</strong> Les explications les mieux étayées sont ailleurs. L'absence de tradition fromagère s'explique mieux par le type d'élevage et la structure agraire : la Bretagne a longtemps été une région de polyculture-élevage avec de petits troupeaux dispersés, sans estives ni transhumance. Or les grands fromages de garde naissent précisément là où il faut transformer un lait abondant et saisonnier, loin du marché, en un produit transportable : les massifs de montagne. Le comté, le beaufort, le cantal sont des réponses à un problème de stockage et de transport que la Bretagne, maritime, densément peuplée et proche de ses marchés, n'avait pas au même degré.</p>
<p>Retiens donc la version honnête : <strong>la gabelle explique bien le beurre salé ; elle n'explique pas l'absence de fromage, qui tient à la géographie de l'élevage.</strong> C'est moins élégant, mais une explication monocausale élégante qui tombe au premier contre-exemple vaut moins qu'une explication exacte.</p>

<h4>Les autoroutes : un autre siècle, une autre cause</h4>
<p>La gratuité des voies rapides bretonnes n'a rien à voir avec la gabelle, et il vaut mieux ne pas les relier.</p>
<p>Elle vient du <strong>plan routier breton</strong>, lancé en 1969 après le référendum perdu par de Gaulle. L'argument était celui de la périphéricité : une région au bout de la péninsule, sans trafic de transit, n'aurait jamais le débit nécessaire pour rentabiliser une concession autoroutière. L'État a donc financé un réseau de voies express à deux fois deux voies, gratuites parce que non concédées — ce sont juridiquement des routes nationales à caractéristiques autoroutières, pas des autoroutes.</p>
<p>Le lien avec la gabelle est donc une coïncidence de récit : deux privilèges d'époques différentes, l'un fiscal et d'Ancien Régime, l'autre budgétaire et gaullien. Ce qui les rapproche réellement est plus intéressant que l'anecdote : dans les deux cas, <strong>la Bretagne a obtenu une dérogation en faisant valoir sa position de négociation</strong> — le traité d'union en 1532, le poids politique régional en 1969. Les exceptions fiscales ne tombent pas du ciel ; elles se négocient, et elles durent plus longtemps que ceux qui les ont négociées.</p>

<h4>Ce que ça apprend sur les impôts</h4>
<p>Trois choses transposables, et la troisième est celle qui sert vraiment.</p>
<p>Un impôt différencié géographiquement crée immédiatement un commerce d'arbitrage, et le coût de surveillance de la frontière peut dépasser le produit de l'impôt. Les gabelous coûtaient cher, et les historiens estiment que la gabelle a produit, à certaines périodes, moins que ce qu'aurait rapporté un impôt uniforme bien plus faible.</p>
<p>Un impôt sur un intrant essentiel déforme toute la chaîne en aval : techniques de conservation, cuisine, élevage. L'incidence réelle d'un impôt n'est presque jamais là où le texte le place.</p>
<p>Et les distorsions survivent très longtemps à l'impôt. Quand tu analyseras un secteur, demande-toi quelles pratiques apparemment culturelles sont en réalité des résidus de réglementations abolies. On en trouve partout — dans la taille des parcelles, l'architecture des immeubles, la structure du capital des sociétés familiales. Une bonne part de ce qu'on prend pour des traditions nationales sont des optimisations fiscales fossilisées.</p>
`,
question: "Cherche dans un secteur que tu connais une pratique que tout le monde prend pour une habitude ou une culture. Remonte à la réglementation qui était en vigueur quand elle est apparue. Est-ce qu'elle existerait encore si on l'inventait aujourd'hui ?",
plus: "Jean Meuvret et les travaux classiques sur la fiscalité d'Ancien Régime · Marc Bloch, <em>Les caractères originaux de l'histoire rurale française</em> — sur la façon dont le droit façonne le paysage · Pour la carte des gabelles : les atlas historiques de la France moderne, qui la reproduisent presque tous"
},
{
id: "tk-anarchisme",
titre: "Le pire ennemi d'à côté",
sous: "Pourquoi marxistes et anarchistes se sont détruits, et ce que ça dit des conflits entre voisins idéologiques",
note: "Adhocratie. Le communisme, pire ennemi de l'anarchisme ?",
src: "Tes notes du 4 décembre 2026",
min: 10,
corps: `
<p>Ton intuition est historiquement juste, et elle est plus intéressante qu'une simple anecdote de sectes rivales : les deux courants partagent le même diagnostic et s'opposent sur une seule question, qui se révèle être la seule qui compte.</p>
<p>Le diagnostic commun : la propriété privée des moyens de production produit la domination, et l'État bourgeois la protège. Marx et Bakounine sont d'accord là-dessus, et ils siègent ensemble dans la Première Internationale.</p>
<p>Le désaccord porte sur la <strong>séquence</strong>. Pour Marx, il faut d'abord prendre le pouvoir d'État, l'utiliser pour transformer la société, et l'État « dépérira » une fois sa fonction accomplie — c'est la dictature du prolétariat comme phase transitoire. Pour Bakounine, c'est une illusion : tout appareil de domination, quel que soit celui qui le tient, reproduit la domination. Il faut détruire l'État en même temps que le capital, et pas une minute après.</p>

<h4>La prédiction de Bakounine</h4>
<p>Il faut la citer de près, parce qu'elle est datée et qu'elle est devenue l'argument le plus solide du camp anarchiste. En 1873, dans <em>Étatisme et anarchie</em>, Bakounine écrit en substance : il n'y aura pas de dictature du prolétariat, mais une dictature <em>sur</em> le prolétariat, exercée par une poignée d'anciens ouvriers devenus fonctionnaires, qui « cesseront d'être des ouvriers » dès qu'ils gouverneront. Il ajoute que les marxistes se consolent en se disant que cette dictature sera temporaire, et que cette consolation est le propre de tous les despotismes.</p>
<p>Quarante-quatre ans avant 1917, c'est une prédiction remarquablement précise. Les marxistes ont une réponse — Bakounine décrit un échec particulier, pas une nécessité — mais la charge de la preuve s'est déplacée avec le siècle.</p>

<h4>Pourquoi la haine, et pas seulement le désaccord</h4>
<p>L'histoire est une succession de ruptures violentes. Marx fait exclure Bakounine de l'Internationale au congrès de La Haye en 1872, dans des conditions procédurales contestées, et transfère le siège à New York pour échapper à la majorité bakouninienne — ce qui tue l'organisation. En 1921, les marins de Kronstadt, qui avaient été l'avant-garde de 1917, se soulèvent en réclamant des soviets libres ; l'Armée rouge, sous les ordres de Trotski, écrase l'insurrection. En Espagne, en mai 1937, les communistes et les anarchistes se tirent dessus dans les rues de Barcelone, en pleine guerre contre Franco — c'est ce que Orwell raconte dans <em>Hommage à la Catalogne</em>, et c'est ce qui lui a coûté son éditeur.</p>
<p>Le mécanisme général porte un nom : Freud l'appelait le <strong>narcissisme des petites différences</strong>. Les communautés voisines et semblables sont celles qui se combattent avec le plus d'acharnement, précisément parce que leur ressemblance menace leur identité. Mais ici, il y a une raison plus structurelle que psychologique, et elle vaut la peine d'être comprise.</p>
<p><strong>On ne se dispute pas avec un adversaire lointain : on se dispute avec celui qui vous conteste le même public.</strong> Les libéraux ne concurrençaient ni les uns ni les autres sur le même terrain ; les anarchistes et les marxistes recrutaient dans les mêmes usines, auprès des mêmes ouvriers, avec un discours à 90 % identique. Ce qui se joue n'est pas la vérité, c'est le monopole de la représentation. Tu verras exactement la même structure dans les luttes d'influence entre équipes d'une même banque qui couvrent des secteurs adjacents.</p>

<h4>L'adhocratie, et ce qu'elle doit aux anarchistes sans le dire</h4>
<p>Le mot vient d'Alvin Toffler en 1970 et a été formalisé par Henry Mintzberg : une organisation sans hiérarchie stable, où des équipes se constituent autour d'un problème puis se dissolvent, où l'autorité vient de l'expertise et non du poste. C'est l'une des cinq configurations de Mintzberg, et il la juge adaptée aux environnements complexes et instables — recherche, cinéma, conseil, agences créatives.</p>
<p>Ce qui est frappant, c'est que les critiques formulées contre elle sont exactement celles que les marxistes adressaient aux anarchistes. Et le texte le plus lucide sur le sujet vient de l'intérieur du mouvement : <em>La tyrannie de l'absence de structure</em>, de Jo Freeman, écrit en 1970 pour les collectifs féministes. Sa thèse : une organisation qui se déclare sans structure n'en est pas dépourvue, elle a seulement une structure <em>informelle</em> — et une structure informelle est par définition invisible, donc non redevable, donc impossible à contester. Les amitiés, l'ancienneté, l'aisance à parler en public deviennent les vraies sources de pouvoir, et personne ne peut en appeler contre elles puisqu'elles n'existent officiellement pas.</p>
<p>C'est, à mon avis, la critique décisive, et elle ne vient ni des marxistes ni des libéraux : elle vient d'une militante qui voulait que son mouvement fonctionne. Elle explique pourquoi les expériences d'entreprise « libérée » finissent presque toutes par réinventer une hiérarchie, souvent pire parce que non écrite.</p>

<h4>La version honnête du débat</h4>
<p>Si tu veux prendre la meilleure version de chaque camp plutôt que la caricature :</p>
<p><strong>Le meilleur argument marxiste contre l'anarchisme</strong> n'est pas « il faut de l'ordre », c'est un argument de coordination. Certaines fonctions — la défense contre une invasion, la gestion d'un réseau ferroviaire, une politique sanitaire — exigent une décision qui s'impose à tous et un appareil capable de l'appliquer. Refuser par principe cet appareil, c'est garantir qu'il sera tenu par l'adversaire. L'Espagne de 1936 en est l'illustration tragique : les colonnes anarchistes refusant la discipline militaire unifiée ont perdu contre une armée qui l'avait.</p>
<p><strong>Le meilleur argument anarchiste contre le marxisme</strong> n'est pas « l'État est méchant », c'est un argument institutionnel qui ressemble beaucoup à celui des libéraux, ce qui est ironique. Un appareil conçu pour la contrainte sélectionne, forme et récompense les gens qui savent contraindre. Il n'y a aucun mécanisme par lequel un tel appareil se déferait lui-même, parce que cela supposerait que ceux qui le tiennent agissent contre leur propre intérêt. Le « dépérissement de l'État » n'est pas réfuté par les faits seulement ; il est non spécifié — personne n'a jamais décrit le mécanisme.</p>
<p>Ce qui donne, pour ta pratique du débat, une règle de portée générale : <strong>quand une théorie prévoit qu'un pouvoir transitoire se dissoudra tout seul, demande toujours par quel mécanisme, et qui en supporte le coût.</strong> C'est vrai pour les mesures d'urgence, les clauses temporaires et les mandats provisoires. Dans un pacte d'actionnaires, c'est même la première chose qu'on regarde.</p>
`,
question: "Prends deux groupes qui se détestent alors qu'ils veulent à peu près la même chose. Qu'est-ce qu'ils se disputent exactement — la fin, les moyens, ou le droit de parler au nom du même public ? La réponse prédit généralement si le conflit peut s'apaiser.",
plus: "Bakounine, <em>Étatisme et anarchie</em> (1873) — les pages sur la dictature du prolétariat · George Orwell, <em>Hommage à la Catalogne</em> (1938) · Jo Freeman, <em>The Tyranny of Structurelessness</em> (1970) — quinze pages, disponibles en ligne, indispensables si tu travailles un jour en organisation plate"
},

{
id: "tk-epistocratie",
titre: "L'écharpe rouge",
sous: "L'argument le plus fort contre l'épistocratie, et pourquoi il est aussi le plus gênant",
note: "Démocratie : on a un problème quand il y a une distinction entre ceux qui gouvernent et ceux qui sont gouvernés. L'élection la supprime-t-elle ? Épistocratie : un vote pondéré par la connaissance ferait mieux, mais les citoyens n'en voudraient pas. Avant, on la valorisait pour ses résultats ; maintenant, on la croit bonne en soi. L'écharpe rouge.",
src: "Tes notes du 4 décembre 2026",
min: 12,
corps: `
<p>Tes notes reconstituent presque intégralement l'argumentaire de Jason Brennan dans <em>Against Democracy</em> (2016), y compris l'objection qui lui est opposée et qu'il considère lui-même comme la plus sérieuse. Reprenons dans l'ordre, parce que l'intérêt est dans l'enchaînement.</p>

<h4>Le point de départ : l'ignorance n'est pas un accident</h4>
<p>Le fait empirique est établi depuis les années 1950 et il est stable : les électorats des démocraties avancées sont massivement mal informés sur les faits politiques de base — qui contrôle quelle chambre, quelle est la part du budget consacrée à l'aide internationale, quel parti porte quelle réforme.</p>
<p>Le point important n'est pas le constat mais son <em>explication</em>, due à Anthony Downs en 1957 : l'<strong>ignorance rationnelle</strong>. S'informer sérieusement coûte du temps ; la probabilité que ton vote change l'issue d'une élection nationale est infinitésimale. L'électeur qui ne s'informe pas se comporte donc rationnellement. Ce n'est pas une paresse à corriger par l'éducation civique, c'est une propriété structurelle du dispositif.</p>
<p>Brennan ajoute un cran, et c'est là que ça devient dérangeant : il distingue l'ignorance (ne pas savoir) de l'<strong>irrationalité</strong> (traiter l'information de façon biaisée pour conforter son appartenance). Il reprend la typologie de Bryan Caplan et classe les électeurs en hobbits — indifférents et mal informés — et hooligans — informés mais partisans, qui consomment l'information comme des supporters de football, en ne retenant que ce qui conforte leur camp. Sa thèse la plus inconfortable est que l'information <em>accroît</em> souvent la polarisation plutôt qu'elle ne la réduit : les plus informés sont aussi les plus systématiquement alignés.</p>
<p>Ta note sur le pro-choix est exactement cela, et c'est la formulation la plus efficace : <em>la plupart des gens ne sont pas démocrates parce qu'ils sont pro-choix, ils sont pro-choix parce qu'ils sont démocrates</em>. L'affiliation précède l'opinion. Les travaux sur le tri partisan le montrent depuis vingt ans : des positions sans lien logique entre elles se regroupent en paquets cohérents dès lors qu'elles deviennent des marqueurs d'appartenance.</p>

<h4>L'épistocratie, et ses formes</h4>
<p>Si le problème est la compétence de l'électorat, la solution évidente est de pondérer le vote par la compétence. Brennan en liste plusieurs formes, de la plus brutale à la plus subtile : restreindre le suffrage par examen, donner des voix supplémentaires aux diplômés (ce que John Stuart Mill proposait déjà en 1861), ou — sa préférence — un <strong>veto épistocratique</strong> où le suffrage reste universel mais où un corps compétent peut annuler des décisions manifestement contraires aux faits établis.</p>
<p>Il mentionne aussi une variante ingénieuse : l'<em>oracle éclairé</em>. On fait voter tout le monde, on recueille en même temps les données démographiques et un test de connaissances, et on calcule statistiquement comment le corps électoral aurait voté s'il avait été uniformément informé. Personne n'est privé de rien, et on corrige le déficit d'information après coup.</p>

<h4>Le vrai débat : instrumental ou intrinsèque</h4>
<p>C'est le cœur, et ta note l'a parfaitement identifié.</p>
<p>La défense <strong>instrumentale</strong> dit : la démocratie est bonne parce qu'elle produit de meilleurs résultats — pas de famines dans les démocraties fonctionnelles, selon le résultat classique d'Amartya Sen ; alternance pacifique ; correction des erreurs. Cette défense est empirique, donc réfutable : s'il existait un système produisant de meilleurs résultats, il faudrait l'adopter. C'est sur ce terrain que Brennan attaque, et il a raison de dire que c'est un terrain glissant.</p>
<p>La défense <strong>intrinsèque</strong> dit : le vote exprime l'égale dignité des citoyens, et cette égalité vaut indépendamment des résultats. Ton rapprochement avec le marché des reins est exactement l'analogie qu'emploient les philosophes de ce camp : certes, autoriser la vente d'organes sauverait des vies, mais on refuse parce que cela traiterait le corps comme une marchandise. Le bénéfice réel ne suffit pas à justifier la transformation du rapport.</p>
<p>Brennan répond que cette défense prouve trop. Nous ne tirons pas au sort les chirurgiens au nom de l'égalité ; nous acceptons partout que les décisions à fort enjeu soient confiées à des compétents. Pourquoi la politique ferait-elle exception ? Il formule son <strong>principe de compétence</strong> : les décisions politiques sont prises à fort enjeu, imposées par la contrainte à des gens qui n'y consentent pas, et devraient donc être prises par des gens compétents et de bonne foi.</p>

<h4>Ton écharpe rouge</h4>
<p>Voici l'objection que Brennan prend le plus au sérieux, due à Thomas Christiano et David Estlund, et qu'il appelle l'<strong>objection sémiotique</strong>.</p>
<p>Imagine une société qui distribue à dix-huit ans une écharpe rouge à tout le monde. Un parti arrive au pouvoir et retire l'écharpe aux homosexuels, en expliquant qu'il n'y a là aucune privation matérielle : l'écharpe n'a pas d'utilité, elle ne tient même pas chaud. L'objection est évidemment imparable — ce que l'écharpe <em>signifie</em> est devenu, par convention sociale, le statut de membre à part entière. La retirer, c'est dire « tu es inférieur ». L'objet n'a aucune valeur intrinsèque ; il a une valeur conventionnelle, et c'est tout aussi réel.</p>
<p>Ta remarque sur les condamnés est le même argument : la privation du droit de vote fonctionne comme une marque d'exclusion civique, ce qui explique qu'on l'applique à des crimes sans rapport avec la chose publique. En France, elle n'est d'ailleurs plus automatique depuis 1994 et doit être prononcée par le juge — une évolution qui va dans le sens de l'objection sémiotique.</p>
<p>La réponse de Brennan est maligne, et il faut la connaître pour ne pas être désarçonné : il concède que l'objection est valable <em>dans nos sociétés telles qu'elles sont</em>, puisque nous avons effectivement investi le vote de cette signification. Mais, dit-il, ce que signifie une pratique n'est pas une donnée de nature : c'est une convention, et les conventions changent. Ton propre exemple l'illustre — si nous découvrions qu'une convention produit des effets pervers, nous la changerions. Son pari est que le jour où l'on reconnaîtra que le vote universel produit de mauvaises décisions, sa signification se déplacera.</p>
<p>Je trouve cette réponse faible, et je te le dis plutôt que de rester neutre. Elle demande de supposer accompli le changement culturel qui rendrait la réforme acceptable, alors que ce changement est précisément ce qui est en jeu. C'est une pétition de principe déguisée en projection historique.</p>

<h4>Les deux sondages qui te chiffonnent</h4>
<p>Ta remarque est excellente et elle mérite d'être traitée sérieusement, parce qu'elle vaut pour tout jugement d'expert.</p>
<p>Les faits, tirés des enquêtes PhilPapers de 2009 et 2020 : parmi les philosophes toutes spécialités confondues, environ trois sur quatre se déclarent athées. Parmi les <em>philosophes de la religion</em>, la majorité est théiste, autour de 70 %. L'écart est spectaculaire. Et tu notes la même structure ailleurs : les politistes sont plus favorables à la démocratie que la moyenne, les économistes plus favorables au libre-échange, les généticiens plus favorables aux OGM.</p>
<p>Deux explications concurrentes, et il faut vraiment les séparer. <strong>L'expertise</strong> : ceux qui connaissent le mieux les arguments sont convaincus par les meilleurs, et leur position est donc un indice de vérité. <strong>L'auto-sélection</strong> : on ne consacre pas sa vie à la philosophie de la religion sans un intérêt préalable pour la question, lequel est corrélé à la croyance. Le sens de la causalité est inversé.</p>
<p>Le départage se fait sur deux critères. Les gens <em>changent-ils</em> d'avis en se spécialisant, ou arrivent-ils déjà convaincus ? Pour la religion, les données disponibles suggèrent plutôt l'auto-sélection, mais on manque d'études longitudinales. Et surtout : y a-t-il un <strong>mécanisme de correction externe</strong> ? C'est le critère décisif. L'épidémiologiste est démenti par les épidémies, l'ingénieur par les ponts qui tombent, l'opérateur de marché par ses pertes. Un philosophe ne reçoit aucun retour de la réalité qui le contraigne à réviser. Son consensus pèse donc beaucoup moins que celui d'une discipline exposée à l'échec — et ta propre suspicion envers les politistes pro-démocratie est justifiée pour cette raison précise.</p>

<h4>Churchill, et le cœur du problème</h4>
<p>La citation est de 1947 aux Communes : la démocratie est la pire forme de gouvernement, à l'exception de toutes les autres qui ont été essayées de temps à autre. Churchill précisait lui-même qu'il reprenait une formule entendue ailleurs.</p>
<p>Ce qu'on en retient d'ordinaire est une résignation ironique. Ce qu'elle dit vraiment est beaucoup plus précis, et c'est une défense <em>comparative</em> : la question n'est jamais « la démocratie est-elle bonne ? » mais « par rapport à quelle alternative réellement disponible, avec les gens réels qui l'administreraient ? »</p>
<p>Et c'est l'objection pratique décisive à l'épistocratie, plus forte à mon avis que l'objection sémiotique. Qui conçoit le test de compétence ? Qui le corrige ? Qui décide de ce qui compte comme « fait établi » ? Toute épistocratie a besoin d'une autorité pour définir la compétence, et cette autorité est elle-même un pouvoir politique — non élu, non contrôlé, et qui aura tout intérêt à définir la compétence comme la ressemblance avec elle-même. Les tests d'alphabétisation du Sud américain étaient formellement neutres ; ils servaient à écarter les électeurs noirs, parce que l'examinateur décidait.</p>
<p>Enfin, pour revenir à ta toute première note — le problème étant la distinction entre gouvernants et gouvernés, l'élection la supprime-t-elle ? — la réponse de la théorie politique est non, et elle est ancienne. Aristote et Montesquieu tenaient l'élection pour <em>aristocratique</em> par nature, et le tirage au sort pour démocratique : élire, c'est choisir les meilleurs, donc instituer une distinction. Bernard Manin l'a redémontré dans <em>Principes du gouvernement représentatif</em>. Le régime sous lequel tu vis n'a jamais prétendu abolir cette distinction : il prétend la rendre révocable. C'est beaucoup moins que ce qu'on lui prête, et c'est peut-être déjà le plus difficile à obtenir.</p>
`,
question: "Applique le critère de correction externe à une expertise à laquelle tu fais confiance. Qui, dans cette discipline, paie un prix quand il se trompe ? Si personne, qu'est-ce qui distingue son consensus d'une convention de corps ?",
plus: "Jason Brennan, <em>Against Democracy</em> (2016) — l'objection sémiotique est au chapitre 3 · David Estlund, <em>Democratic Authority</em> (2008) — la meilleure réfutation, par un philosophe qui prend l'épistocratie au sérieux · Bernard Manin, <em>Principes du gouvernement représentatif</em> (1995) — sur élection contre tirage au sort · Les enquêtes PhilPapers 2009 et 2020, consultables en ligne"
},

{
id: "tk-enfer",
titre: "Fermé de l'intérieur",
sous: "Si l'enfer est un état et non un lieu, pourquoi quelqu'un y resterait-il ?",
note: "L'enfer comme état interne après avoir péché ? Pour aller au paradis il faut être sanctifié, passer par le fait d'avoir eu tort. Les portes de l'enfer sont fermées de l'intérieur — mais pourquoi refuser sciemment Dieu si on souffre ?",
src: "Tes notes du 4 décembre 2026",
min: 10,
corps: `
<p>La formule que tu cites est de C. S. Lewis, dans <em>Le problème de la souffrance</em> (1940) : « les portes de l'enfer sont verrouillées de l'intérieur ». Elle condense une position qu'on appelle en théologie la <strong>conception du choix</strong> de l'enfer, et elle résout un problème tout en en créant un autre — le tien.</p>

<h4>Le problème qu'elle résout</h4>
<p>La conception traditionnelle pose une difficulté morale que tout athée soulève en trente secondes : un châtiment infini pour des fautes finies est disproportionné, et un Dieu qui l'inflige est un tortionnaire. L'objection est sérieuse, et elle a traversé toute l'histoire chrétienne.</p>
<p>La conception du choix déplace la responsabilité. Dieu ne condamne personne ; il offre, et certains refusent. L'enfer n'est pas une sentence prononcée mais la conséquence logique d'un refus maintenu. Lewis : « À la fin, il n'y a que deux sortes de gens — ceux qui disent à Dieu "que ta volonté soit faite" et ceux à qui Dieu dit "que ta volonté soit faite". »</p>
<p>Cette position s'accompagne presque toujours de ton autre intuition, celle de l'enfer comme <strong>état</strong> plutôt que comme lieu. Elle est très ancienne : on la trouve chez Isaac le Syrien au VII<sup>e</sup> siècle, qui soutient que le feu de l'enfer <em>est</em> l'amour de Dieu, éprouvé comme tourment par ceux qui le refusent. Même réalité, expérience opposée selon la disposition de celui qui la reçoit. Le Catéchisme de l'Église catholique a adopté une formulation proche — l'enfer comme « état d'auto-exclusion définitive » — et Jean-Paul II l'a dit publiquement en 1999.</p>

<h4>Ton objection, qui est la bonne</h4>
<p>Elle est exactement celle que les philosophes de la religion opposent à Lewis, et elle a un nom : <strong>le problème de la motivation</strong>. Si l'enfer est réellement souffrance, et si le sujet sait que Dieu seul peut l'en sortir, alors persister dans le refus est irrationnel. Or on ne tient généralement pas quelqu'un pour responsable d'un choix qu'aucun agent rationnel ne ferait en connaissance de cause. La liberté qui justifie l'enfer semble exiger une ignorance ou une déraison qui, elles, le disqualifient.</p>
<p>Trois réponses sérieuses existent. Je te les donne avec leur point faible, parce que c'est ce qui t'intéresse.</p>
<p><strong>La réponse de la corruption progressive.</strong> C'est celle de Lewis dans <em>Le grand divorce</em> : le damné n'est plus un agent rationnel capable d'évaluer son intérêt. À force de choix successifs, il s'est réduit à ses préférences les plus étroites — l'orgueil, le ressentiment — au point que ce qui choisit en lui n'est plus une personne mais « une grogne sans personne pour grogner ». Il ne refuse pas le bonheur au terme d'un calcul : il n'a plus la capacité de le vouloir. Le point faible est évident : si le damné n'est plus un agent rationnel, en quoi son refus est-il encore libre ? On déplace le problème sans le résoudre.</p>
<p><strong>La réponse du coût.</strong> Sortir de l'enfer supposerait de reconnaître qu'on a eu tort sur toute la ligne — ce que ta note formule très bien par « passer par le fait d'avoir eu tort ». Si l'identité d'une personne s'est entièrement construite sur son refus, la repentance n'est pas un ajustement, c'est une annihilation de soi. Certains préfèrent souffrir plutôt que de se dissoudre. C'est psychologiquement observable : on connaît tous quelqu'un qui préfère maintenir une position intenable plutôt que d'admettre son erreur, et qui en paie un prix réel. Milton le formulait déjà — « mieux vaut régner en enfer que servir au ciel ».</p>
<p><strong>La réponse universaliste.</strong> Elle consiste à mordre la balle : si personne ne refuserait rationnellement, personne ne refuse en définitive. L'enfer existe, mais il est temporaire et purificateur, et tous finissent par se tourner vers Dieu. C'est l'<em>apocatastase</em>, défendue par Origène au III<sup>e</sup> siècle, condamnée par le concile de Constantinople en 553, et revenue en force dans la théologie du XX<sup>e</sup> siècle — Balthasar soutenant qu'on peut légitimement <em>espérer</em> que tous soient sauvés sans l'affirmer. David Bentley Hart, plus récemment, va jusqu'au bout : il soutient que l'enfer éternel est incohérent avec la notion même d'un Dieu bon, et que la position universaliste est la seule tenable. Son point faible : si le salut est garanti, les choix d'une vie perdent une part de leur poids, et c'est précisément ce que la tradition refuse.</p>

<h4>Ta première intuition : la sanctification</h4>
<p>« Pour aller au paradis il faut être sanctifié, passer par le fait d'avoir eu tort » — tu reformules sans le savoir une divergence théologique majeure, et elle vaut d'être nommée.</p>
<p>Dans la tradition occidentale issue de la Réforme, la justification est principalement <em>forensique</em> : un verdict d'acquittement prononcé sur le croyant, à qui la justice du Christ est imputée. Le statut change ; la transformation intérieure suit, mais n'est pas la condition.</p>
<p>Dans la tradition catholique et plus encore orientale, le salut est une <em>transformation réelle</em> : la <strong>theosis</strong>, la divinisation, résumée par la formule d'Athanase — Dieu s'est fait homme afin que l'homme devienne Dieu. Le salut n'est pas un changement de statut juridique mais un devenir, qui prend du temps et qui fait mal. Le purgatoire, dans cette optique, n'est pas une prison pour les dettes mais une salle d'opération.</p>
<p>Et si on adopte cette seconde vue, ta question se reformule de façon beaucoup plus intéressante : l'enfer n'est pas le lieu où l'on est puni, c'est l'état de <em>qui refuse d'être transformé</em>. La souffrance qu'on y éprouve n'est pas infligée de l'extérieur ; c'est la douleur de la résistance elle-même, comme un membre qu'on refuse de laisser remettre en place. Lewis emploie exactement cette image dans <em>Le grand divorce</em>, où les fantômes trouvent l'herbe du ciel trop dure pour leurs pieds : le ciel n'est pas inhospitalier, ce sont eux qui ne sont pas assez réels pour l'habiter.</p>

<h4>Ce qui reste, même si tu n'y crois pas</h4>
<p>Tu travailles la philosophie de la religion comme discipline, pas comme profession de foi. La structure argumentative de ce débat se transpose entièrement hors de la théologie, et c'est pour cela qu'il vaut la peine.</p>
<p>Le problème général est celui de la <strong>liberté comme justification d'un mauvais sort</strong>. Dès qu'on affirme « il a choisi, donc il assume », on reprend la structure de Lewis, et on hérite de ses difficultés. Est-ce que le choix était informé ? L'agent était-il capable d'évaluer ses options ? Son incapacité résulte-t-elle de choix antérieurs — et si oui, remonte-t-on indéfiniment ? Tu retrouveras ce raisonnement dans les débats sur la dette, l'addiction, la pauvreté et la responsabilité pénale, mot pour mot.</p>
<p>Et le critère de Lewis vaut la peine d'être retenu comme outil : la question n'est pas de savoir si la porte est fermée, mais <strong>de quel côté est la serrure</strong>. Pour chaque situation où quelqu'un semble enfermé, demande-toi ce qu'il lui en coûterait exactement de sortir. Si le prix est de renier ce qui le constitue, alors « il n'a qu'à sortir » n'est pas un argument — c'est une façon de ne pas regarder le prix.</p>
`,
question: "Prends une situation où tu dirais spontanément « il l'a bien cherché ». Quel est le coût réel, pour cette personne, de changer de position ? Si ce coût inclut de renier ce qui fait son identité, est-ce que sa liberté de sortir est encore une vraie liberté ?",
plus: "C. S. Lewis, <em>Le problème de la souffrance</em> (1940), chapitre 8, et <em>Le grand divorce</em> (1945) — bref et saisissant · Isaac le Syrien, <em>Discours ascétiques</em>, sur le feu comme amour · David Bentley Hart, <em>That All Shall Be Saved</em> (2019) — la défense universaliste la plus agressive · Jerry Walls, <em>Hell: The Logic of Damnation</em> — la défense de la conception du choix, qui répond frontalement à ton objection"
},
{
id: "tk-thermie",
titre: "D'où vient la chaleur",
sous: "Sang chaud, sang froid : une différence de degré qui coûte dix fois plus cher",
note: "Creuser sang froid / sang chaud. D'où vient la chaleur ? Pourquoi cette différence évolutive ? Différence de nature ou de degré ? Mourir de froid ou de chaud, lequel est le plus simple ? Quelle tolérance ?",
src: "Tes notes du 4 décembre 2026",
min: 10,
corps: `
<p>Commençons par le vocabulaire, parce qu'il induit en erreur. « Sang froid » et « sang chaud » sont abandonnés par les biologistes : le sang d'un lézard au soleil est plus chaud que le tien. Les bons termes séparent deux axes distincts, et c'est en les séparant qu'on répond à ta question sur la nature ou le degré.</p>
<p><strong>Premier axe : d'où vient la chaleur.</strong> Un <em>endotherme</em> la produit par son propre métabolisme. Un <em>ectotherme</em> la prend à l'extérieur. <strong>Second axe : la température est-elle stable.</strong> Un <em>homéotherme</em> la maintient constante, un <em>poïkilotherme</em> la laisse varier avec le milieu.</p>
<p>Les deux axes ne se superposent pas, et c'est tout l'intérêt. Un poisson des abysses est ectotherme mais sa température ne varie jamais, l'eau profonde étant à température constante : ectotherme et homéotherme. À l'inverse, une marmotte en hibernation laisse sa température tomber près de zéro : endotherme et, pendant quelques mois, poïkilotherme. La réponse à ta question est donc : <strong>différence de degré, sur deux axes indépendants, avec un continuum peuplé sur toute sa longueur.</strong></p>

<h4>D'où vient la chaleur, concrètement</h4>
<p>De l'inefficacité. Toute conversion d'énergie en perd une part en chaleur, et la respiration cellulaire ne fait pas exception : la chaîne qui transforme les nutriments en énergie utilisable dissipe une grande partie de l'énergie du glucose. Tu chauffes parce que tes mitochondries sont médiocres, et ta température est le résidu thermique d'une combustion permanente.</p>
<p>Les endothermes ont transformé ce déchet en fonction, par trois mécanismes. Un métabolisme de base élevé : à masse égale, un mammifère consomme au repos de l'ordre de dix fois ce que consomme un reptile. Le frisson, qui est une contraction musculaire dont le travail mécanique s'annule et dont il ne reste que la chaleur. Et la <strong>thermogenèse sans frisson</strong>, dans le tissu adipeux brun : une protéine, l'UCP1, court-circuite délibérément la production d'énergie utilisable pour ne produire que de la chaleur. C'est un chauffage d'appoint biologique, très développé chez les nouveau-nés et les hibernants.</p>

<h4>Pourquoi payer dix fois plus cher</h4>
<p>C'est la vraie énigme évolutive, parce que le coût est écrasant : un mammifère doit manger environ dix fois plus qu'un reptile de même masse pour rester en vie. Une seule chose justifie un tel prix, un avantage majeur. Trois hypothèses sont en concurrence, et aucune n'a gagné.</p>
<p><strong>L'hypothèse de l'endurance aérobie.</strong> La plus solide. Un ectotherme peut être explosif — un crocodile est rapide sur dix mètres — mais il s'épuise en quelques dizaines de secondes, parce qu'il fonctionne en anaérobie et accumule du lactate qu'il mettra des heures à éliminer. Un endotherme a une capacité aérobie soutenue : il peut marcher des heures, poursuivre une proie, défendre un territoire. La sélection aurait d'abord porté sur l'endurance, la température stable venant en sous-produit.</p>
<p><strong>L'hypothèse de la niche nocturne.</strong> Les premiers mammifères, petits et nocturnes, vivaient sous la domination des dinosaures. La nuit, un ectotherme est inerte. Produire sa propre chaleur ouvre un créneau temporel entier où les prédateurs diurnes sont inactifs. Cette hypothèse expliquerait aussi pourquoi les mammifères ont une si bonne audition et un odorat développé mais une vision des couleurs appauvrie par rapport aux reptiles et aux oiseaux : un goulot d'étranglement nocturne.</p>
<p><strong>L'hypothèse du soin parental.</strong> Maintenir des œufs ou des petits à température constante exige de produire de la chaleur. Elle est jugée plus faible, parce qu'elle explique mal l'origine du caractère.</p>
<p>Un point que ta question n'anticipe pas : l'endothermie est apparue <em>au moins deux fois indépendamment</em>, chez les ancêtres des mammifères et chez les dinosaures dont descendent les oiseaux, et probablement plusieurs fois de façon partielle. Le thon et l'espadon réchauffent leurs muscles et leurs yeux ; certains requins maintiennent leur musculature au-dessus de l'eau ambiante ; le python femelle frissonne pour couver. L'endothermie n'est pas un seuil franchi une fois : c'est une solution que l'évolution retrouve chaque fois que l'endurance ou la précision sensorielle deviennent décisives.</p>

<h4>Froid ou chaud : ta question la plus intéressante</h4>
<p>La réponse est nette et contre-intuitive : <strong>mourir de chaud est beaucoup plus facile, et beaucoup plus rapide.</strong></p>
<p>La raison est asymétrique. Côté froid, tu as une marge : l'hypothermie s'installe progressivement, les fonctions ralentissent, et le ralentissement lui-même <em>protège</em> en réduisant les besoins en oxygène. C'est pourquoi la réanimation après noyade en eau glacée est parfois possible après des temps considérables, et pourquoi la règle en médecine d'urgence est qu'un patient hypotherme n'est pas déclaré mort avant d'avoir été réchauffé.</p>
<p>Côté chaud, aucune marge. Les protéines se dénaturent à partir de quelques degrés au-dessus de la température normale, et la dénaturation est irréversible. Pire, le mécanisme s'emballe : plus la température monte, plus le métabolisme s'accélère, plus il produit de chaleur. Un coup de chaleur peut tuer en moins d'une heure, et la défaillance d'organes continue parfois après le refroidissement. En résumé : <em>le froid ralentit la chimie, la chaleur la casse</em>. Ralentir est réversible, casser ne l'est pas.</p>
<p>D'où une asymétrie de tolérance que tu peux retenir : un humain au repos supporte une température centrale basse jusque vers 32 °C sans lésion définitive, mais au-delà de 42 °C en haut, les lésions sont rapides. Le haut est une falaise, le bas une pente.</p>

<h4>Ce qui compte vraiment : l'humidité</h4>
<p>Il y a une donnée que la question « quelle tolérance ? » rend visible, et qui est devenue centrale dans les travaux sur le climat.</p>
<p>Un humain évacue sa chaleur principalement par l'évaporation de la sueur, et l'évaporation ne dépend pas de la température mais de l'humidité de l'air. On mesure cela par la <strong>température humide</strong> : celle que donne un thermomètre dont le bulbe est enveloppé d'un linge mouillé, c'est-à-dire la température la plus basse qu'un corps puisse atteindre par évaporation.</p>
<p>Si la température humide dépasse durablement la température de la peau — le seuil théorique classiquement retenu est 35 °C — aucun refroidissement par sueur n'est possible. Ni l'ombre, ni le repos, ni l'eau fraîche n'y changent quelque chose : un corps en bonne santé meurt en quelques heures. Des travaux expérimentaux récents suggèrent que le seuil réel est plus bas, de l'ordre de 30 à 31 °C pour des sujets jeunes et en forme. Ce seuil a été franchi brièvement dans quelques endroits du golfe Persique et de la vallée de l'Indus.</p>
<p>Retiens le principe, il se transpose : <strong>ce n'est pas la température qui tue, c'est l'impossibilité d'évacuer.</strong> C'est vrai thermiquement, c'est vrai pour un système électrique, et c'est vrai pour un bilan — une entreprise ne meurt pas de ses pertes mais de son incapacité à les absorber. La question utile n'est jamais la grandeur du choc, c'est la capacité de dissipation.</p>
`,
question: "L'endothermie coûte dix fois plus cher en énergie pour un gain d'endurance et d'autonomie. Dans quels contextes paierais-tu dix fois le coût de fonctionnement d'un système pour qu'il reste opérationnel en permanence, au lieu de dépendre de son environnement ? C'est exactement l'arbitrage d'une trésorerie de sécurité.",
plus: "Frank Seebacher, sur l'évolution de l'endothermie et ses origines multiples · Raymond Huey &amp; Albert Bennett, « Phylogenetic studies of coadaptation », sur les préférences thermiques des reptiles · Vecellio et al., <em>Journal of Applied Physiology</em> (2022) — les mesures expérimentales du seuil de température humide, plus basses que les 35 °C théoriques"
},

{
id: "tk-consentement",
titre: "Le mot « viol » chez les animaux",
sous: "Un désaccord de vocabulaire qui est en réalité un désaccord sur ce qu'est le consentement",
note: "Le consentement dans le monde animal ? Pourquoi parle-t-on de viol animal ?",
src: "Tes notes du 4 décembre 2026",
min: 10,
corps: `
<p>La question est plus fine qu'elle n'en a l'air, parce qu'elle oblige à dire ce qu'on entend par consentement — et la réponse qu'on donne engage bien au-delà de la biologie.</p>
<p>Commençons par le fait. La contrainte sexuelle existe largement chez les animaux, et elle est parfois spectaculaire. Chez les canards, les femelles subissent des copulations forcées de la part de groupes de mâles — c'est l'une des rares espèces d'oiseaux où le mâle a un organe intromittent, et où une véritable course aux armements anatomique s'est engagée : l'organe du mâle est en spirale, et l'appareil de la femelle a développé une spirale inverse et des culs-de-sac, dispositif qui lui permet de contrôler la fécondation même lorsqu'elle ne peut pas éviter l'accouplement. Patricia Brennan a décrit cette coévolution, et c'est l'un des cas les plus nets où l'anatomie témoigne d'un conflit.</p>
<p>Chez les punaises de lit, le mâle perce l'abdomen de la femelle pour y injecter son sperme — l'<em>insémination traumatique</em> — avec un coût mesurable en durée de vie. Chez les dauphins, des coalitions de mâles isolent une femelle et la maintiennent plusieurs jours. Chez les orangs-outans, les mâles non dominants pratiquent des accouplements forcés de façon systématique, au point que ce soit une stratégie reproductive alternative et non un accident.</p>

<h4>Le débat sur le mot</h4>
<p>Il a été vif chez les biologistes, et il mérite d'être pris au sérieux des deux côtés.</p>
<p><strong>Contre l'emploi de « viol ».</strong> Le mot est juridique et moral : il suppose un consentement, c'est-à-dire la capacité d'accorder ou de refuser une permission, ce qui requiert des représentations mentales dont on ne peut créditer une punaise. Employer ce vocabulaire, c'est projeter une catégorie humaine sur un comportement qui n'en relève pas. Pire, c'est risquer le trajet inverse — « c'est naturel, les animaux le font » — qui est un sophisme naturaliste classique mais qui fonctionne redoutablement bien en discussion. La communauté a largement adopté les termes neutres de <em>copulation forcée</em> ou de <em>coercition sexuelle</em>, et cette prudence n'est pas de la pudibonderie.</p>
<p><strong>Pour l'emploi du mot.</strong> La description purement mécanique rate quelque chose de réel : il y a un <em>conflit d'intérêts</em>, une résistance active, un coût imposé à l'une des parties par l'autre. Décrire cela comme une simple variation de stratégie reproductive gomme précisément l'asymétrie qui fait l'objet. Et l'argument contre le sophisme naturaliste vaut dans les deux sens : si on ne peut pas tirer « c'est bien » de « c'est naturel », on ne peut pas non plus refuser un mot descriptif par crainte de son mésusage.</p>
<p>La position raisonnable, qui est devenue majoritaire : <strong>utiliser « coercition sexuelle » pour décrire, et réserver le vocabulaire moral à ce qui en relève.</strong> Mais retiens que ce n'est pas une querelle de puristes : la question de fond est de savoir si le consentement est un fait psychologique ou un statut juridique, et la réponse n'est pas évidente.</p>

<h4>Ce que le consentement exige, décomposé</h4>
<p>C'est l'exercice qui vaut la peine, parce qu'il révèle que le consentement n'est pas une chose mais un empilement.</p>
<p><strong>Niveau 1 : une préférence.</strong> Préférer un état à un autre et agir en conséquence. Pratiquement tous les animaux l'ont, y compris très simples. Une femelle qui fuit a une préférence et elle l'exprime.</p>
<p><strong>Niveau 2 : un choix exercé.</strong> La <em>choix de la femelle</em> est un pan entier de la biologie de l'évolution depuis Darwin, et c'est un mécanisme causal puissant : la queue du paon n'existe que parce que des femelles ont choisi. Dans beaucoup d'espèces, le mécanisme est même interne — chez les canards comme chez de nombreux insectes, les femelles stockent le sperme de plusieurs mâles et en contrôlent l'utilisation. On appelle cela le <em>choix cryptique</em>. Du point de vue fonctionnel, c'est une forme de refus qui s'exerce après coup.</p>
<p><strong>Niveau 3 : la compréhension.</strong> Savoir à quoi on consent, en comprendre les conséquences. C'est ici que la plupart des animaux décrochent : rien n'indique qu'un canard relie copulation et descendance.</p>
<p><strong>Niveau 4 : la communication d'une permission.</strong> Signifier à autrui un accord que celui-ci reconnaît comme engageant. Cela suppose des états mentaux attribués à l'autre, et cela n'existe clairement que chez nous.</p>
<p>Ce que montre cette décomposition : il y a bien quelque chose comme un <em>choix</em> partout, et quelque chose comme un <em>consentement</em> nulle part ailleurs que chez les humains. Et le droit humain lui-même travaille ces niveaux séparément — c'est pourquoi le consentement d'un mineur ou d'une personne sous emprise est écarté : il peut y avoir préférence exprimée sans les conditions des niveaux 3 et 4.</p>

<h4>Un détour qui éclaire : la contrainte sans violence</h4>
<p>Les primatologues ont décrit un phénomène qui déplace la question, et qui est le plus pertinent pour toi.</p>
<p>Chez les chimpanzés, Muller et Wrangham ont montré que les mâles qui exercent une agression <em>chronique</em> contre certaines femelles — pas au moment de l'accouplement, mais de façon répétée dans le temps — obtiennent plus d'accouplements avec elles. La coercition efficace n'est pas l'usage de la force au moment de l'acte ; c'est l'installation d'un rapport où la force devient inutile parce que son usage est anticipé. On appelle cela l'<em>hypothèse de l'intimidation à long terme</em>.</p>
<p>Ce résultat est important parce qu'il brise l'opposition commode entre contrainte visible et consentement. Entre les deux, il y a tout un espace où le choix est formellement exercé mais où les options ont été préalablement réduites par quelqu'un qui y avait intérêt. Et cet espace est exactement celui qui occupe le droit contemporain, sous les noms d'emprise, de contrainte morale, d'abus d'autorité.</p>
<p>La leçon dépasse largement le sujet : <strong>un choix n'est pas libre parce qu'il est exercé sans violence au moment où il est exercé ; il est libre si les options disponibles n'ont pas été fermées par celui qui en bénéficie.</strong> Tu retrouveras le même raisonnement en droit de la consommation sur les clauses abusives, en droit du travail sur la démission contrainte, et dans l'examen d'une négociation où l'une des parties a organisé l'absence d'alternative.</p>

<h4>Pourquoi on y projette tant</h4>
<p>Reste ta question initiale — pourquoi en parle-t-on autant ? Parce que le monde animal sert depuis toujours de réservoir d'arguments moraux, et dans les deux sens.</p>
<p>L'histoire des sciences en est pleine : pendant des décennies, la femelle a été décrite comme passive et le mâle comme actif, à rebours des données disponibles, parce que cette grille correspondait aux attentes sociales des observateurs. C'est Sarah Blaffer Hrdy, dans les années 1980, qui a montré l'ampleur de l'angle mort en documentant la polyandrie et les stratégies reproductives actives des femelles primates — des comportements qui étaient sous les yeux de tous et que personne n'avait codés.</p>
<p>Ce qui donne le vrai enseignement méthodologique, et c'est celui que je te laisse : <strong>quand une description de la nature coïncide trop bien avec l'ordre social de celui qui la produit, c'est le signal qu'il faut vérifier les données, pas les admirer.</strong> Vaut pour la biologie du XIX<sup>e</sup> siècle comme pour les théories économiques qui démontrent que les choses sont exactement comme elles doivent être.</p>
`,
question: "Décompose le consentement en quatre niveaux — préférence, choix exercé, compréhension, permission communiquée. Prends maintenant une situation humaine où le consentement est contesté. À quel niveau précis le désaccord porte-t-il ? C'est presque toujours le troisième ou le quatrième, jamais le premier.",
plus: "Patricia Brennan et al., sur la coévolution anatomique chez les canards · Martin Muller &amp; Richard Wrangham (dir.), <em>Sexual Coercion in Primates and Humans</em> (2009) — l'hypothèse de l'intimidation à long terme · Sarah Blaffer Hrdy, <em>The Woman That Never Evolved</em> (1981) — sur l'angle mort des observateurs"
},
{
id: "tk-autonomie",
titre: "Le violoniste et l'échange de cerveau",
sous: "Pourquoi l'argument d'autonomie corporelle ne suffit pas, et ce que Destiny gagne en basculant sur la personne",
note: "Dillahunty et Destiny : intéressant, l'argument de l'autonomie corporelle pour justifier l'avortement, mais ses limites, et comment le justifier au maximum ? Destiny bascule sur la personne : blesser quelque chose, puis blesser quelque chose qui sait ce que ça fait d'être quelque chose — on valorise l'expérience consciente. Échanger le cerveau plutôt que le cœur change la personne.",
src: "Tes notes du 4 décembre 2026",
min: 12,
corps: `
<p>Tu as repéré, en regardant deux débatteurs, le point exact où la philosophie morale contemporaine s'est déplacée sur ce sujet depuis cinquante ans. Ça vaut la peine de le reconstruire proprement, parce que la structure de l'argument se transpose bien au-delà.</p>

<h4>L'argument d'autonomie corporelle, dans sa meilleure version</h4>
<p>Il vient de Judith Jarvis Thomson, « A Defense of Abortion », 1971. Son coup de génie est de <em>concéder</em> le point le plus difficile : admettons, pour les besoins de la discussion, que le fœtus soit une personne de plein droit. L'avortement reste-t-il permis ?</p>
<p>Son expérience de pensée : tu te réveilles branché à un violoniste célèbre, inconscient, atteint d'une maladie rénale. La Société des amateurs de musique t'a enlevé pendant la nuit parce que tu es le seul donneur compatible. Débranche-toi et il meurt. Il faut tenir neuf mois.</p>
<p>Presque tout le monde juge qu'on peut se débrancher. Et pourtant le violoniste est indiscutablement une personne. Conclusion de Thomson : <strong>le droit à la vie n'inclut pas le droit d'utiliser le corps d'autrui</strong>, même quand c'est le seul moyen de survivre. La question de la personnalité du fœtus devient, pour cet argument, sans objet.</p>

<h4>Les quatre limites, dans l'ordre de gravité</h4>
<p>Tu as raison de dire qu'il y a des limites, et il vaut mieux les connaître que les découvrir en face de quelqu'un.</p>
<p><strong>Un : l'enlèvement.</strong> Dans le cas du violoniste, tu n'as rien fait pour t'y retrouver. Dans la plupart des grossesses, il y a eu un acte volontaire dont la grossesse est une conséquence prévisible. L'objection de la responsabilité causale est la plus courante, et Thomson y a répondu par le cas des graines de personnes qui flottent dans l'air et s'enracinent dans ton canapé malgré les moustiquaires que tu as posées — autrement dit : prendre des précautions contre un risque ne vaut pas consentement au résultat. La réponse est bonne mais elle ne convainc pas ceux qui tiennent la responsabilité pour engagée dès l'acte.</p>
<p><strong>Deux : tuer contre laisser mourir.</strong> Se débrancher, c'est cesser une aide. La plupart des méthodes d'avortement ne se contentent pas de retirer un soutien. Thomson distingue le droit de ne pas être tué du droit à l'assistance ; l'objection consiste à dire que l'analogie glisse de l'un à l'autre.</p>
<p><strong>Trois : la relation parentale.</strong> Tu n'as aucune obligation spéciale envers un violoniste inconnu. On considère généralement que les parents ont des obligations envers leurs enfants que les étrangers n'ont pas — c'est même la base de l'infraction de délaissement. L'analogie neutralise cette asymétrie en la supposant absente.</p>
<p><strong>Quatre, et c'est la plus importante stratégiquement : l'argument prouve trop peu.</strong> Au mieux, il établit un droit de cesser la grossesse, pas un droit à la mort du fœtus. S'il devenait possible de transférer un embryon dans un utérus artificiel, l'argument de Thomson serait entièrement satisfait par cette solution. Beaucoup de défenseurs du droit à l'avortement trouvent ce résultat insuffisant — et c'est exactement ce qui pousse à changer de terrain.</p>

<h4>Le basculement : de l'espèce à l'expérience</h4>
<p>Voilà pourquoi la bascule que tu as observée n'est pas un esquive mais une amélioration.</p>
<p>La question « est-ce un être humain ? » est biologique et sa réponse est triviale : un embryon humain appartient à l'espèce humaine, personne ne le conteste. La question qui fait le travail moral est différente : <strong>qu'est-ce qui fait qu'un être compte moralement ?</strong></p>
<p>Et la réponse qui domine aujourd'hui en philosophie morale est celle que tu as notée : ce qui compte, c'est qu'il y ait <em>quelque chose que cela fait</em> d'être cet être. La formule vient de Thomas Nagel, « What Is It Like to Be a Bat? » (1974) : un être est conscient s'il existe un point de vue depuis l'intérieur, une expérience subjective. Une pierre n'a pas de point de vue. Une chauve-souris en a un, même si nous ne pouvons pas nous le représenter.</p>
<p>La conséquence morale est directe : on ne peut léser que ce qui a des intérêts, et on ne peut avoir des intérêts que si les choses peuvent aller bien ou mal <em>pour soi</em>. Bentham l'avait écrit en 1789, et sa phrase reste la plus efficace du débat : la question n'est pas « peuvent-ils raisonner ? » ni « peuvent-ils parler ? », mais « peuvent-ils souffrir ? »</p>
<p>Ce critère a un avantage décisif sur l'appartenance à l'espèce : il explique pourquoi on ne traite pas de la même façon un embryon de quatre semaines et un nourrisson, alors que les deux sont humains. Et il a un coût, qu'il faut assumer : il étend la considération morale à beaucoup d'animaux. On ne peut pas utiliser la sentience pour trancher le début de la vie humaine et la mettre de côté quand on passe à table — c'est l'objet d'un autre de tes textes.</p>

<h4>Ton échange de cerveau</h4>
<p>C'est l'expérience de pensée qui verrouille l'argument, et elle est d'une efficacité redoutable en discussion.</p>
<p>Si on te greffe le cœur de quelqu'un d'autre, tu restes toi. Son foie, ses poumons, ses reins : toujours toi. Maintenant, imagine qu'on transplante ton cerveau dans un autre corps. Où es-tu ? Tout le monde répond spontanément : je suis parti avec le cerveau. Et si on échange les cerveaux de deux personnes, personne n'hésite — elles ont changé de corps.</p>
<p>Ce que cela révèle : <strong>nos intuitions sur l'identité personnelle suivent la continuité psychologique, pas l'organisme biologique.</strong> C'est l'argument de John Locke, repris et systématisé par Derek Parfit dans <em>Reasons and Persons</em> (1984). Parfit en tire une conclusion plus radicale encore : ce qui compte n'est même pas l'identité, c'est la continuité des états mentaux — et cette continuité admet des degrés, ce qui expliquerait pourquoi certaines questions d'identité n'ont pas de réponse exacte.</p>
<p>Appliqué au débat : si ce qui fait de toi une personne est localisé dans l'activité cérébrale, alors un organisme humain dépourvu de cette activité n'est pas encore une personne, au sens moral du terme. C'est la même logique qui fonde la mort cérébrale — nous avons déjà, en droit, décidé que la fin de la personne coïncide avec la fin de l'activité cérébrale et non avec l'arrêt de l'organisme. La symétrie est difficile à refuser sans dire pourquoi les deux bouts seraient différents.</p>

<h4>Comment on y répond, et ce que ça te coûte</h4>
<p>Prends la meilleure version adverse, sinon tu t'entraînes contre un mannequin.</p>
<p>La réponse la plus sérieuse est celle de <strong>l'argument du potentiel</strong> et de sa variante, l'argument « des futurs semblables aux nôtres » de Don Marquis (1989). Marquis ne parle ni de Dieu ni d'âme : il demande <em>pourquoi</em> il est mal de tuer un adulte. Réponse : parce qu'on le prive de la totalité de ce que son futur contenait. Or un embryon a lui aussi un futur de cette sorte. Donc le tuer est mal pour la même raison. L'argument est redoutable parce qu'il accepte entièrement le cadre laïc et fonde l'interdit sur la privation, pas sur la sentience présente.</p>
<p>Les réponses possibles : un embryon n'a pas encore d'identité psychologique telle qu'il puisse y avoir un futur <em>qui soit le sien</em> ; et l'argument prouve trop, puisqu'il condamnerait la contraception par le même raisonnement appliqué un cran plus tôt — objection que Marquis anticipe, en soutenant qu'avant la conception il n'existe aucun individu identifiable à qui attribuer le futur.</p>
<p>Et c'est là que tu dois être honnête sur le coût de ta position : <strong>le critère de la sentience admet des degrés et n'a pas de frontière nette.</strong> Les premières traces d'activité thalamo-corticale apparaissent progressivement au cours de la grossesse, et aucun instant précis ne fait basculer un être de l'absence d'expérience à sa présence. Un critère graduel appliqué à une décision binaire produira toujours une zone grise, et prétendre le contraire est le signe qu'on défend un camp plutôt qu'une thèse.</p>

<h4>La structure à retenir</h4>
<p>L'enchaînement vaut bien au-delà de ce sujet, et c'est pour cela qu'il mérite d'être su par cœur.</p>
<p>Thomson concède le point adverse et montre que la conclusion ne suit pas — c'est la stratégie la plus élégante en argumentation, parce qu'elle rend inutile le désaccord factuel. Son argument atteint sa limite parce qu'il est <em>conditionnel</em> : il dépend d'une analogie, et toute analogie se discute sur ses différences. Le basculement vers la sentience change de registre : au lieu de contester la conclusion, il conteste le critère lui-même, et il propose à la place un critère qui explique nos autres jugements — sur les animaux, sur la mort cérébrale, sur les comas.</p>
<p>La leçon générale : <strong>un argument qui ne fait que bloquer la conclusion adverse est toujours plus fragile qu'un argument qui propose un critère rendant compte de l'ensemble de nos jugements.</strong> Le premier gagne un échange ; le second déplace le débat.</p>
`,
question: "Applique le test de l'échange d'organes à toi-même : quelle partie de toi peut être remplacée sans que tu cesses d'être toi ? Maintenant, la même question pour un critère moral — qu'est-ce qui pourrait disparaître d'un être sans qu'il cesse de compter moralement ?",
plus: "Judith Jarvis Thomson, « A Defense of Abortion », <em>Philosophy &amp; Public Affairs</em> (1971) — vingt pages, le texte le plus discuté de la philosophie morale du XX<sup>e</sup> siècle · Thomas Nagel, « What Is It Like to Be a Bat? » (1974) · Don Marquis, « Why Abortion Is Immoral », <em>Journal of Philosophy</em> (1989) — la meilleure objection laïque · Derek Parfit, <em>Reasons and Persons</em> (1984), troisième partie"
},

{
id: "tk-hypocrisie",
titre: "L'hommage du vice à la vertu",
sous: "Pourquoi l'hypocrite reconnaît malgré lui ce qu'il trahit",
note: "Explique « hypocrisy is the compliment that vice pays to virtue » ou quelque chose comme ça.",
src: "Tes notes du 4 décembre 2026",
min: 10,
corps: `
<p>La formule est de La Rochefoucauld, maxime 218 des <em>Réflexions ou sentences et maximes morales</em> (1665) : « L'hypocrisie est un hommage que le vice rend à la vertu. » La version anglaise qui circule en est la traduction.</p>
<p>Elle est brillante parce qu'elle est à double détente, et la plupart des gens n'en retiennent qu'une.</p>

<h4>La première lecture : un argument logique</h4>
<p>Pour simuler une vertu, il faut d'abord savoir laquelle est tenue pour une vertu. L'hypocrite ne se contente pas de mal agir : il prend la peine de dissimuler, ce qui suppose qu'il a identifié la norme, l'a jugée contraignante aux yeux des autres, et a estimé que paraître la respecter lui serait profitable.</p>
<p>D'où le paradoxe : <strong>l'hypocrisie est une preuve de l'autorité d'une norme, pas de son inexistence.</strong> Un monde sans hypocrites ne serait pas un monde vertueux ; ce serait un monde où personne n'estime la vertu assez pour qu'il vaille la peine d'en avoir l'air.</p>
<p>Un exemple contemporain rend la chose nette. Quand une entreprise maquille son bilan environnemental, elle témoigne que la norme écologique a acquis assez de force pour qu'il soit coûteux de s'en afficher exempte. Il y a trente ans, personne ne prenait cette peine — et ce n'était pas un progrès. Le mensonge est le symptôme d'une victoire partielle de la norme qu'il trahit.</p>

<h4>La seconde lecture : une attaque</h4>
<p>Mais La Rochefoucauld n'est pas un moraliste consolant, et il serait absurde de lire cette maxime comme un éloge. Son projet est tout entier de montrer que ce qu'on prend pour de la vertu est de l'<strong>amour-propre</strong> habillé. Sa maxime 1 annonce la couleur : « Ce que nous prenons pour des vertus n'est souvent qu'un assemblage de diverses actions et de divers intérêts. » Et la 171 : « Les vertus se perdent dans l'intérêt comme les fleuves se perdent dans la mer. »</p>
<p>Dans ce contexte, dire que le vice rend hommage à la vertu, c'est aussi dire : voilà tout ce qu'il en reste. La vertu règne, mais en façade seulement ; son empire se mesure au nombre de ses imitations. L'hommage est un hommage de cour — la révérence qu'on fait à un roi dont on complote la chute.</p>
<p>C'est pour cela que la maxime fonctionne dans les deux sens, et qu'elle est utilisable par les deux camps d'une discussion. Celui qui veut défendre une norme dira : regardez, même ses adversaires la simulent. Celui qui veut la dénoncer dira : regardez, il n'en reste que la simulation.</p>

<h4>Le vrai débat : l'hypocrisie est-elle le pire des vices ?</h4>
<p>Là-dessus, il y a un désaccord philosophique sérieux, et c'est lui qui rend le sujet utile plutôt que spirituel.</p>
<p><strong>Thèse : l'hypocrisie est un vice second, donc mineur.</strong> Judith Shklar, dans <em>Ordinary Vices</em> (1984), soutient que les sociétés libérales ont fait de l'hypocrisie le vice suprême, ce qui est une erreur de hiérarchie — la cruauté est pire. Et l'obsession anti-hypocrisie a un coût politique : elle pousse à l'authenticité agressive, où l'on se vante de « dire tout haut ce que les autres pensent tout bas », ce qui revient à faire de la grossièreté une preuve de sincérité. Beaucoup de politique contemporaine se joue là.</p>
<p>Elle ajoute un argument imparable : <strong>l'hypocrite agit mieux qu'il ne pense.</strong> Celui qui donne par vanité donne quand même ; celui qui respecte une règle par peur du scandale la respecte. La civilité est largement faite de comportements que nous n'avons pas envie d'avoir. Une société où chacun n'agirait que selon ses sentiments réels serait invivable.</p>
<p><strong>Antithèse : l'hypocrisie corrompt le mécanisme même.</strong> L'objection sérieuse ne porte pas sur l'acte mais sur l'information. Les normes ne fonctionnent que si les comportements renseignent sur ce que les gens tiennent pour acceptable. L'hypocrisie massive détruit ce signal : chacun croit être le seul à ne pas croire, personne n'ose le dire, et une norme que personne n'approuve se maintient par l'illusion que tous les autres y adhèrent. Les économistes appellent cela l'<em>ignorance pluraliste</em>, et c'est le mécanisme qui explique pourquoi certains régimes s'effondrent en quelques jours — le jour où le signal se révèle faux pour tout le monde en même temps.</p>
<p>Et il y a une forme d'hypocrisie qui n'a aucune excuse : celle qui consiste à <em>appliquer la norme aux autres</em> tout en s'en exemptant. Ce n'est plus un écart entre le dire et le faire, c'est une revendication de privilège. La condamnation évangélique de la paille et de la poutre vise exactement cela, et elle reste la formulation la plus exacte du problème.</p>

<h4>Le piège argumentatif, et c'est le plus utile pour toi</h4>
<p>Retiens ceci, parce que tu le verras à chaque débat : <strong>accuser quelqu'un d'hypocrisie ne réfute jamais sa thèse.</strong> C'est une forme de l'attaque sur la personne, que les logiciens appellent le <em>tu quoque</em>.</p>
<p>Si un médecin fumeur te dit que le tabac tue, son tabagisme n'infirme rien de ce qu'il affirme. Si quelqu'un qui prend l'avion défend une politique climatique, l'incohérence est réelle mais elle ne porte que sur lui, pas sur la politique. L'incohérence entre les actes et les paroles est une information sur la <em>crédibilité du locuteur</em>, pas sur la <em>vérité de l'énoncé</em>. Confondre les deux est une faute de raisonnement, et c'est probablement la plus répandue de toutes dans le débat public.</p>
<p>La nuance : l'accusation est pertinente lorsque la thèse défendue porte précisément sur ce qui est faisable. Si quelqu'un soutient qu'une discipline est aisée et qu'il n'y parvient pas lui-même, son échec est une donnée pertinente — non pas parce qu'il est hypocrite, mais parce qu'il est un contre-exemple à sa propre affirmation.</p>
<p>Donc, en pratique : quand on te reproche une incohérence, sépare les deux questions à voix haute. « Tu as raison, je ne suis pas à la hauteur de ce que je défends — maintenant, est-ce que ce que je défends est faux ? » Cette phrase désarme la plupart des attaques, parce qu'elle concède ce qui est vrai pour mieux refuser ce qui ne suit pas.</p>
`,
question: "Trouve une norme que tu respectes en public sans y adhérer tout à fait. Est-ce que ton respect apparent renforce la norme pour les autres, ou est-ce qu'il brouille le signal ? La réponse détermine si ton hypocrisie est un service rendu ou un parasitage.",
plus: "La Rochefoucauld, <em>Maximes</em> (1665) — les maximes 1, 171 et 218 se lisent en deux minutes et occupent une soirée · Judith Shklar, <em>Ordinary Vices</em> (1984), le chapitre « Let Us Not Be Hypocritical » · Timur Kuran, <em>Private Truths, Public Lies</em> (1995) — sur la falsification des préférences et les effondrements soudains"
},

{
id: "tk-surerogation",
titre: "Bien sans être dû",
sous: "Le territoire entre l'obligatoire et l'interdit, et pourquoi il se referme",
note: "Le fait qu'une chose soit moralement vertueuse n'en fait pas une obligation morale.",
src: "Tes notes du 4 décembre 2026",
min: 10,
corps: `
<p>Ta phrase énonce une distinction qui porte un nom et qui a une histoire : la <strong>surérogation</strong>. Un acte surérogatoire est bon, louable, et pourtant non obligatoire — son accomplissement mérite l'éloge, son omission n'encourt aucun reproche.</p>
<p>Le mot vient du latin <em>supererogare</em>, « dépenser au-delà de ce qui a été alloué », et de la parabole du bon Samaritain dans la Vulgate : l'homme laisse deux deniers à l'aubergiste et ajoute que si celui-ci dépense davantage, il le remboursera au retour — <em>quodcumque supererogaveris</em>. La théologie catholique en a fait une catégorie à part entière, les œuvres surérogatoires, distinctes des commandements ; les Réformateurs l'ont rejetée, en soutenant qu'on ne peut rien faire de plus que ce que Dieu commande.</p>

<h4>Le texte qui a rouvert la question</h4>
<p>En philosophie morale moderne, la référence est l'article de J. O. Urmson, « Saints and Heroes » (1958). Sa thèse : la tripartition classique — obligatoire, permis, interdit — ne rend pas compte de nos jugements réels, parce qu'elle n'a pas de case pour le héros.</p>
<p>Son exemple est resté : un soldat se jette sur une grenade pour sauver ses camarades. Nous le tenons pour admirable au plus haut point. Mais si un autre soldat, dans la même situation, ne le fait pas, nous ne le jugeons pas coupable — et c'est bien la preuve que le sacrifice n'était pas dû. Si nous considérions l'acte comme obligatoire, l'abstention serait une faute, ce que personne ne soutient.</p>
<p>Urmson en tire une conclusion sur l'architecture de la morale : il existe un seuil de ce qui est exigible de tous, et au-delà de ce seuil s'étend un territoire d'actes désirables que personne n'est tenu d'accomplir. La morale a un plancher, pas seulement une direction.</p>

<h4>Pourquoi certaines théories n'ont pas de place pour ça</h4>
<p>C'est l'intérêt réel de la notion : elle sert de test aux théories morales. Une théorie qui ne peut pas loger la surérogation est en difficulté, parce qu'elle contredit un jugement que tout le monde porte.</p>
<p><strong>L'utilitarisme classique ne le peut pas.</strong> S'il faut maximiser le bien, alors l'acte qui produit le plus de bien est le seul permis, et tous les autres sont fautifs. Il n'y a plus d'espace entre le mieux et le dû : tout ce qui n'est pas optimal devient interdit. C'est la source de l'objection d'exigence excessive, qui fait l'objet d'un autre de tes textes.</p>
<p><strong>Le kantisme a du mal.</strong> Kant distingue les devoirs parfaits — ne pas mentir, ne pas tuer — et les devoirs imparfaits — la bienfaisance, le développement de ses talents. Les seconds laissent une latitude : on doit aider autrui, mais Kant ne dit ni quand, ni combien, ni qui. Certains commentateurs y voient l'équivalent kantien de la surérogation ; d'autres objectent que la latitude n'est pas la même chose que la non-obligation. Le débat n'est pas tranché.</p>
<p><strong>L'éthique de la vertu l'absorbe sans effort</strong>, et c'est son meilleur argument. Si la question morale n'est pas « que dois-je faire ? » mais « quelle sorte de personne devenir ? », alors la gradation est naturelle : il y a des minima de décence, et il y a l'excellence, et il n'est pas nécessaire que la seconde soit due pour qu'elle soit désirable.</p>

<h4>Le problème sérieux : le paradoxe de la surérogation</h4>
<p>Il faut en parler, parce que c'est l'objection qui tient.</p>
<p>Si un acte est moralement meilleur qu'un autre, et que les deux me sont ouverts, comment peut-il être <em>permis</em> de choisir le moins bon ? La formulation est de James Dreier et Paul McNamara : il semble contradictoire de dire à la fois « A est moralement supérieur à B » et « tu peux faire B sans qu'on ait rien à te reprocher ».</p>
<p>Les réponses sérieuses passent par la même idée : l'agent a des <strong>prérogatives</strong>, c'est-à-dire que ses propres projets comptent pour lui plus qu'ils ne comptent dans un décompte impersonnel. Samuel Scheffler a formalisé cela sous le nom de prérogative centrée sur l'agent : je suis autorisé à accorder à ma vie un poids disproportionné, non pas parce qu'elle vaut davantage, mais parce qu'une morale qui l'interdirait détruirait la possibilité d'avoir une vie à soi. Le sacrifice reste meilleur ; simplement, on ne peut pas l'exiger sans exiger que les gens cessent d'être des individus avec des engagements.</p>

<h4>Où ça se joue vraiment</h4>
<p>La distinction n'est pas scolaire, et trois terrains la rendent brûlante.</p>
<p><strong>Le don.</strong> L'argument de Peter Singer sur l'enfant qui se noie vise précisément à convertir du surérogatoire en obligatoire : si tu sauverais un enfant au prix de tes chaussures, alors tu dois donner pour sauver des enfants lointains, la distance n'étant pas moralement pertinente. Le mouvement de l'altruisme efficace a construit tout un programme sur ce déplacement.</p>
<p><strong>L'alimentation.</strong> Le végétarisme est-il un idéal louable ou une exigence minimale ? Le désaccord ne porte presque jamais sur les faits — tout le monde reconnaît la souffrance animale — mais sur la case dans laquelle ranger l'abstention.</p>
<p><strong>Le métier.</strong> La question se posera à toi concrètement : jusqu'où un professionnel doit-il aller au-delà du mandat ? Signaler à un client un risque qu'on ne lui a pas demandé d'examiner est surérogatoire ou obligatoire selon qu'on le lit comme une obligation déontologique ou comme un service.</p>

<h4>Le mécanisme qui referme le territoire</h4>
<p>Voici ce que ta note ne dit pas et qui est, à mon avis, le plus intéressant : <strong>la surérogation est instable.</strong> Elle a tendance à se convertir en obligation, par un mécanisme identifiable.</p>
<p>Quand un acte généreux devient courant, il cesse d'être remarquable ; quand il cesse d'être remarquable, son omission devient visible ; et ce qui est visiblement omis finit par être reproché. L'histoire du droit du travail, de la sécurité des produits, de la responsabilité environnementale est intégralement celle de pratiques volontaires devenues standards, puis obligations, puis minima dont le non-respect est sanctionné. La charité privée d'hier est l'impôt d'aujourd'hui.</p>
<p>Ce qui donne, pour toi, une règle d'anticipation plus utile que la distinction elle-même : <strong>devant une pratique volontaire qui se répand dans un secteur, demande-toi quand elle deviendra une norme, puis une obligation.</strong> C'est ainsi qu'on lit l'arrivée d'une réglementation avant qu'elle n'arrive — elle commence presque toujours par être la bonne pratique de quelques-uns.</p>
`,
question: "Cite un acte que tu considères comme admirable mais non obligatoire. Qu'est-ce qui le maintient de ce côté de la ligne — le coût pour celui qui l'accomplit, ou simplement le fait que peu de gens le fassent ? Si c'est le second, combien de temps la ligne tiendra-t-elle ?",
plus: "J. O. Urmson, « Saints and Heroes » (1958) — quinze pages, l'origine du débat moderne · Samuel Scheffler, <em>The Rejection of Consequentialism</em> (1982) — la prérogative de l'agent · Peter Singer, « Famine, Affluence, and Morality » (1972) — la tentative de supprimer le territoire · Paul McNamara, l'entrée « Supererogation » de la Stanford Encyclopedia, pour la cartographie du paradoxe"
},
{
id: "tk-experiences",
titre: "Fabriquer l'expérience de pensée",
sous: "La méthode des cas : comment on construit le contre-exemple qui fait craquer un principe",
note: "J'aime beaucoup les sujets un peu challengeants philosophiquement. Par exemple : es-tu pour la possibilité de tuer quelqu'un qui entre chez toi ? D'accord, mais si c'est un enfant ? Si c'est la notion de propriété privée, alors pareil si quelqu'un entre par effraction dans ta voiture ? Ces expériences de pensée sont très intéressantes pour challenger une idée. Comment les entraîner ?",
src: "Tes notes du 4 décembre 2026",
min: 12,
corps: `
<p>Ce que tu décris est une technique, elle s'enseigne, et ton propre exemple en contient déjà les trois mouvements. Je vais te les nommer, puis te donner la méthode de fabrication.</p>

<h4>Ce que fait réellement une expérience de pensée</h4>
<p>Elle n'apporte aucune information nouvelle sur le monde. Son travail est de <strong>séparer des variables que la réalité maintient toujours ensemble</strong>. Quand quelqu'un affirme un principe, il a généralement en tête un cas typique où dix facteurs se présentent groupés. L'expérience de pensée en isole un seul et demande si le jugement tient encore.</p>
<p>Daniel Dennett les appelle des <em>pompes à intuition</em>, et il ajoute l'avertissement qui compte : une pompe à intuition est une machine, et une machine a des boutons de réglage. Le travail philosophique consiste moins à admirer le scénario qu'à tourner les boutons un par un pour voir lequel commande le jugement.</p>

<h4>Les trois mouvements de ton exemple</h4>
<p><strong>Un : le cas pur.</strong> « Peut-on tuer quelqu'un qui entre chez soi ? » Beaucoup répondent oui spontanément. Mais le cas typique fait tenir ensemble quatre choses : une menace pour les personnes, une violation de domicile, une atteinte aux biens, et l'impossibilité de fuir. La réponse intuitive ne dit pas laquelle de ces quatre choses justifie.</p>
<p><strong>Deux : la variation qui isole.</strong> « Et si c'est un enfant ? » Ce réglage retire la menace en laissant tout le reste. Si l'intuition s'effondre, c'est que le principe réel n'était pas « défendre son domicile » mais « se défendre d'une menace ». Tu viens d'identifier la variable qui porte le jugement.</p>
<p><strong>Trois : la généralisation forcée.</strong> « Alors, pareil pour ta voiture ? » Ce mouvement prend le principe que ton interlocuteur a énoncé — la propriété — et l'applique à un cas où il mène à une conclusion qu'il refuse. C'est la <em>reductio ad absurdum</em> : on ne conteste pas le principe, on montre qu'il ne survit pas à sa propre portée.</p>
<p>Il se trouve que le droit a tranché exactement dans ce sens, ce qui confirme que ton intuition suit une distinction robuste : la légitime défense des personnes admet des moyens que la défense des biens n'admet pas, et en droit français elle exige une riposte proportionnée, exclut la défense de biens par un homicide volontaire, et ne couvre pas les dispositifs automatiques. Les systèmes qui autorisent largement la force létale au domicile — la doctrine du château aux États-Unis — font exactement le contraire, et c'est bien un choix de valeur, pas une évidence.</p>

<h4>La méthode : six boutons à tourner</h4>
<p>Voilà le vrai contenu de ta question « comment les entraîner ». Prends n'importe quel principe et fais-le passer par les six réglages. L'un d'eux finit toujours par mordre.</p>
<p><strong>1. Le nombre.</strong> Un contre cinq. C'est le ressort du tramway, et toute sa postérité. Si ton principe tient pour un individu, demande ce qu'il devient face à une multitude.</p>
<p><strong>2. La distance.</strong> Physique, temporelle, relationnelle. Sauver l'enfant qui se noie devant toi contre envoyer l'argent à l'autre bout du monde. Si le jugement change, demande en quoi la distance est moralement pertinente — la réponse est rarement disponible.</p>
<p><strong>3. L'agent contre le patient.</strong> Faire contre laisser faire, tuer contre laisser mourir, pousser contre dévier. La différence entre l'aiguillage et le pont du tramway ne tient qu'à cela, et elle retourne la majorité des répondants.</p>
<p><strong>4. La connaissance.</strong> Et si tu ne savais pas ? Et si tu ne pouvais pas savoir ? C'est le réglage qui sépare la responsabilité du résultat.</p>
<p><strong>5. L'identité des parties.</strong> Et si c'était ton frère ? Un inconnu ? Un ennemi ? Ce bouton révèle si ton principe est impartial ou s'il suppose une relation.</p>
<p><strong>6. L'échelle extrême.</strong> Pousse la quantité jusqu'à l'absurde. C'est le mouvement du monstre d'utilité, dont parle un autre de tes textes : si ton principe tient à un million d'unités de plaisir, que devient-il à l'infini ?</p>
<p>Le voile d'ignorance de Rawls est, à cet égard, l'expérience de pensée la mieux construite du XX<sup>e</sup> siècle : un seul réglage — tu ne sais pas quelle place tu occuperas — et tout le reste du dispositif en découle.</p>

<h4>Les trois erreurs à éviter</h4>
<p>Parce qu'une expérience de pensée mal faite est pire qu'aucune, et qu'on te la retournera.</p>
<p><strong>Changer deux variables à la fois.</strong> C'est la faute la plus courante. Si ton cas modifie à la fois le nombre et le mode d'action, tu ne sauras pas lequel des deux a produit le changement de jugement. Une variation à la fois, toujours.</p>
<p><strong>Smuggler la conclusion dans la description.</strong> Dennett appelle cela le piège du scénario biaisé : si tu décris l'intrus comme « un monstre » ou comme « un pauvre garçon perdu », tu as déjà fait le travail dans l'énoncé. Un bon cas se décrit en termes que les deux camps accepteraient avant de connaître la question.</p>
<p><strong>Oublier que l'intuition peut être le symptôme, pas la preuve.</strong> C'est l'objection la plus sérieuse à toute la méthode. Nos jugements spontanés sur ces cas s'expliquent parfois par des mécanismes qui n'ont rien de moral : des travaux ont montré que la réponse au cas du pont mobilise des circuits liés à l'aversion pour le contact physique direct. Si ton intuition vient de là, elle enregistre une répugnance, pas une vérité. D'où le principe de prudence : une expérience de pensée fait apparaître une <em>tension</em> entre nos jugements ; c'est à toi de décider lequel des deux abandonner, et l'expérience elle-même ne te le dit pas.</p>

<h4>L'équilibre réfléchi : ce qu'on vise</h4>
<p>Le nom de la méthode complète est de Rawls : l'<strong>équilibre réfléchi</strong>. On part de ses jugements particuliers et de ses principes généraux, on les confronte, et quand ils se heurtent on ajuste — tantôt le principe, tantôt le jugement — jusqu'à obtenir un ensemble cohérent.</p>
<p>Ce qui est libérateur dans cette formulation : <strong>rien n'est inviolable</strong>. Une intuition forte peut faire tomber un principe élégant, et un principe solide peut faire abandonner une intuition tenace — c'est ainsi que la plupart des gens ont cessé de juger moralement pertinente l'appartenance ethnique. L'exercice n'est pas de déduire la morale de principes premiers, c'est de rendre ses jugements mutuellement compatibles.</p>

<h4>Comment t'entraîner concrètement</h4>
<p>Quatre exercices, par ordre de difficulté.</p>
<p><strong>Le premier : nommer la variable cachée.</strong> Prends une opinion que tu as, écris le cas typique auquel tu penses, et liste tout ce qui est vrai dans ce cas. Tu en trouveras toujours plus que tu ne croyais. Ensuite, retire-les un par un.</p>
<p><strong>Le deuxième : la symétrie.</strong> Prends ton principe et applique-le à un cas où tu refuses la conclusion. Si tu n'y parviens pas, ton principe est peut-être plus étroit que tu ne le pensais — ou tu es incohérent, et c'est aussi une découverte.</p>
<p><strong>Le troisième : construire le cas qui te fait mal.</strong> C'est l'exercice le plus formateur, et presque personne ne le fait. Au lieu de chercher l'expérience de pensée qui démolit la position adverse, cherche celle qui démolit la tienne. Si tu n'en trouves aucune, tu n'as probablement pas compris ta propre position.</p>
<p><strong>Le quatrième : vérifier la possibilité.</strong> Une objection courante est que certains scénarios sont si éloignés du réel qu'on ne peut pas se fier à nos jugements à leur sujet. Elle a du poids pour les cas de science-fiction, beaucoup moins pour les cas ordinaires. Règle pratique : <strong>plus ton cas est proche d'une situation réelle, plus ton intuition est fiable ; plus il est extravagant, plus il ne sert qu'à tester la cohérence logique d'un principe, pas à établir quoi que ce soit.</strong></p>
<p>Et un dernier conseil de pratique du débat : ne sors jamais le cas extrême en premier. Ton interlocuteur se braque et flaire le piège. Commence par le cas sur lequel vous êtes d'accord, fais-lui énoncer le principe <em>lui-même</em>, et ne fais varier qu'ensuite. On n'abandonne pas facilement un principe qu'on vient d'affirmer à voix haute — c'est d'ailleurs pour cela que le faire énoncer est la moitié du travail.</p>
`,
question: "Prends une position à laquelle tu tiens. Construis l'expérience de pensée qui la mettrait le plus en difficulté — pas celle qui la défend. Si tu n'en trouves pas en cinq minutes, c'est le signe que tu as mémorisé une conclusion plutôt que compris un argument.",
plus: "Daniel Dennett, <em>Intuition Pumps and Other Tools for Thinking</em> (2013) · Philippa Foot, « The Problem of Abortion and the Doctrine of Double Effect » (1967) — l'origine du tramway, dans un article qui parle d'autre chose · John Rawls, <em>Théorie de la justice</em> (1971), sur l'équilibre réfléchi · Joshua Greene, <em>Moral Tribes</em> (2013) — pourquoi nos intuitions sur ces cas ne sont pas toujours des données morales"
},

{
id: "tk-exigence",
titre: "Le monstre d'utilité",
sous: "Quand une théorie morale demande trop, est-ce une objection contre elle ?",
note: "Avec Alex O'Connor : l'exigence d'une telle théorie morale fait-elle quelque chose à sa portée ontologique ? Par exemple un monde où nous devrions nous donner à manger à une race supérieure pour lui procurer infiniment de plaisir — le devrions-nous ? Sans doute pas, mais quelle objection ? Psychologiquement impossible, mais à voir, parce que ça mène à plus de problèmes que de solutions.",
src: "Tes notes du 4 décembre 2026",
min: 12,
corps: `
<p>Ton scénario a un nom : c'est le <strong>monstre d'utilité</strong>, construit par Robert Nozick dans <em>Anarchie, État et utopie</em> (1974). Nozick imagine un être qui tire de toute ressource beaucoup plus de satisfaction que quiconque. L'utilitarisme, qui commande de maximiser la somme du bien-être, implique alors que tout doit lui être donné : la somme totale est plus élevée s'il mange notre part que si nous la gardons. L'objection est qu'une théorie qui autorise, voire exige, le sacrifice de tous au profit d'un seul a manifestement raté quelque chose.</p>
<p>Et ta question principale — l'exigence d'une théorie dit-elle quelque chose sur sa validité ? — est l'un des débats les plus actifs de la philosophie morale. Il porte le nom d'<strong>objection d'exigence excessive</strong>.</p>

<h4>De quoi il s'agit exactement</h4>
<p>Une morale conséquentialiste stricte ne connaît pas de seuil. S'il faut produire le plus de bien possible, alors tout euro dépensé en restaurant est un euro qui aurait pu acheter un traitement antipaludique. Il n'y a pas de moment où l'on a fait sa part : il y a toujours un acte disponible qui produit plus de bien que celui qu'on s'apprête à accomplir. La morale devient un maître sans repos.</p>
<p>Peter Singer l'assume largement — son article de 1972 soutient que nous devrions donner jusqu'au point où donner davantage nous coûterait quelque chose de comparable à ce que nous soulageons. Il le reconnaît lui-même : cela impliquerait de changer entièrement nos vies.</p>
<p>Bernard Williams a formulé l'attaque la plus profonde, et elle ne porte pas sur la difficulté mais sur l'<strong>intégrité</strong> : une théorie qui me demande d'être un simple canal par lequel passe le bien impersonnel me demande d'abandonner les projets qui font que ma vie est la mienne. Or ce sont ces projets qui me donnent une raison d'agir. La théorie scie la branche sur laquelle elle est assise.</p>

<h4>La question que tu poses vraiment</h4>
<p>« L'exigence d'une théorie fait-elle quelque chose à sa portée ? » — reformulons-la en trois questions distinctes, parce qu'elles n'ont pas la même réponse.</p>
<p><strong>Est-ce une objection logique ?</strong> Non. Qu'une théorie soit difficile à suivre ne la rend pas fausse. La gravitation ne cesse pas d'être vraie parce que tomber fait mal. Si la morale est une affaire de vérité indépendante de nous, son exigence n'est pas un argument — c'est une mauvaise nouvelle.</p>
<p><strong>Est-ce une objection pratique ?</strong> Oui, et sérieusement. Il y a un principe largement admis — « devoir implique pouvoir » — selon lequel on ne peut être obligé à ce qu'on ne peut pas faire. Si une théorie prescrit un comportement dont aucun être humain n'est capable, elle cesse d'être un guide pour l'action. Et une morale qui ne guide rien ne remplit plus la fonction pour laquelle on en voulait une. Ton intuition — « psychologiquement pas possible » — est exactement cet argument, et il est recevable.</p>
<p><strong>Est-ce une objection à la théorie en tant que théorie ?</strong> C'est là que ça devient intéressant, et la réponse dépend de ce qu'on croit faire quand on fait de la morale. Si l'on pense découvrir des faits moraux indépendants de nous, l'exigence n'est pas un critère. Si l'on pense construire un ensemble de règles destinées à rendre la coopération possible entre humains réels, alors une règle que personne ne peut suivre est une mauvaise règle, et l'exigence est une objection décisive. <strong>Le désaccord sur l'objection d'exigence est donc, au fond, un désaccord sur la nature de l'entreprise morale.</strong> C'est ce que ta note appelle, maladroitement mais justement, un effet sur la portée ontologique.</p>

<h4>Les trois réponses des utilitaristes</h4>
<p>Prends leur meilleure version, elles sont plus solides qu'on ne croit.</p>
<p><strong>L'utilitarisme à deux niveaux</strong>, de R. M. Hare : le critère de ce qui est juste est bien la maximisation, mais la <em>procédure de décision</em> quotidienne doit être faite de règles simples, parce que calculer les conséquences à chaque instant produit de pires résultats que suivre des principes. Un agent qui tenterait le calcul intégral se tromperait davantage. La morale exigeante reste vraie au niveau critique, et inapplicable au niveau pratique — par un argument utilitariste lui-même.</p>
<p><strong>La distinction entre le bon et le requis</strong> : Singer lui-même a fini par proposer un seuil praticable, en expliquant qu'un standard atteignable produit plus de dons effectifs qu'un standard parfait que tout le monde abandonne. C'est une concession réelle, et elle est fondée sur l'efficacité.</p>
<p><strong>Le rejet pur et simple</strong> : certains, comme Shelly Kagan, mordent la balle. L'exigence est réelle, nos intuitions contraires sont le produit de notre confort, et une théorie ne doit pas être taillée pour nous arranger. C'est la position la plus cohérente, et la plus difficile à vivre.</p>

<h4>Pourquoi le monstre d'utilité est une objection différente</h4>
<p>Il faut bien séparer les deux attaques, parce qu'elles ne frappent pas au même endroit.</p>
<p>L'objection d'exigence dit : la théorie me demande trop. Le monstre d'utilité dit tout autre chose : <strong>la théorie autorise qu'on me sacrifie</strong>. Nozick vise ce qu'il appelle, dans une autre formule, l'incapacité de l'utilitarisme à prendre au sérieux la <em>distinction entre les personnes</em>. Additionner les bien-être revient à traiter l'humanité comme un seul grand récipient de satisfaction, dans lequel peu importe où le contenu est logé. Or il n'existe pas d'entité qui éprouverait la somme : il n'y a que des individus, chacun n'éprouvant que le sien. Le sacrifice d'un homme au profit de dix ne lui est compensé par rien, parce qu'il n'existe aucun sujet qui vivrait le bilan.</p>
<p>C'est, à mon avis, la critique la plus forte de l'utilitarisme, bien plus que l'exigence. Et elle explique pourquoi ta race supérieure te paraît monstrueuse : pas parce qu'elle demande beaucoup, mais parce qu'elle traite les gens comme des réservoirs.</p>
<p>Les réponses sont de trois sortes. <strong>Nier la possibilité</strong> : la capacité de plaisir est bornée, un tel être ne peut pas exister, et une théorie n'a pas à être jugée sur des cas impossibles. C'est faible si l'on admet que le cas teste la <em>structure</em> de la théorie plutôt que son application. <strong>Changer de monnaie</strong> : passer des plaisirs aux préférences satisfaites ne sauve rien, le monstre pouvant avoir des préférences démesurées. <strong>Changer de fonction</strong> : adopter un principe de maximin ou une pondération prioritaire aux plus mal lotis — mais on cesse alors d'être utilitariste, ce qui est une façon de donner raison à Nozick.</p>

<h4>Ce que tu dois en retenir pour discuter</h4>
<p>Trois choses.</p>
<p><strong>Un.</strong> Distingue toujours « cette théorie demande trop » de « cette théorie autorise l'injustice ». La première se négocie, la seconde est structurelle.</p>
<p><strong>Deux.</strong> Quand tu objectes « c'est psychologiquement impossible », tu fais un argument valable, mais limité : il montre qu'une théorie est inutilisable comme guide, pas qu'elle est fausse. Si ton interlocuteur est un réaliste moral, il te répondra que la vérité ne se règle pas sur nos capacités, et il aura raison dans son cadre. Dis-le avant lui, cela t'évitera de perdre l'échange.</p>
<p><strong>Trois.</strong> La vraie question que soulève ta note est celle de l'articulation entre la validité d'une théorie et son applicabilité. Les meilleurs philosophes moraux l'ont traitée en séparant deux usages : une théorie peut être correcte comme <em>critère</em> de ce qui est bien, et désastreuse comme <em>méthode</em> de décision. Confondre les deux produit des discussions interminables où chacun répond à côté. Tu verras exactement le même problème en finance : un modèle de valorisation peut être théoriquement correct et inutilisable en pratique, et les deux reproches ne se traitent pas de la même façon.</p>
`,
question: "Reprends ton scénario de la race supérieure. Qu'est-ce qui te choque exactement : l'ampleur de ce qu'on te demande, ou le fait que ton existence soit traitée comme une ressource ? Si c'est le second, l'argument de l'impossibilité psychologique est hors sujet — et tu as une objection bien plus forte à sa place.",
plus: "Robert Nozick, <em>Anarchie, État et utopie</em> (1974), le monstre d'utilité et la séparation des personnes · Bernard Williams, dans Smart &amp; Williams, <em>Utilitarianism: For and Against</em> (1973) — l'argument de l'intégrité · Peter Singer, « Famine, Affluence, and Morality » (1972) · Shelly Kagan, <em>The Limits of Morality</em> (1989) — celui qui assume"
},

{
id: "tk-souffrance",
titre: "Combien, exactement",
sous: "Comparer des souffrances : l'exercice qu'on refuse de faire et qu'on fait quand même",
note: "Aussi intéressant : si on dit que c'est horrible ce qu'on fait aux animaux, à quel point ça l'est ? La violence psychologique, à quel point ça compte ?",
src: "Tes notes du 4 décembre 2026",
min: 12,
corps: `
<p>Tes deux questions n'en font qu'une, et c'est celle que presque personne n'ose poser : <strong>une souffrance se compare-t-elle à une autre, et comment ?</strong> On préfère dire qu'on ne compare pas. Puis on arbitre quand même — avec un budget de santé, une politique publique, une décision personnelle — et le refus de comparer explicitement ne fait que rendre l'arbitrage invisible.</p>

<h4>Pourquoi la question résiste</h4>
<p>Trois obstacles réels, qu'il faut nommer avant de prétendre les surmonter.</p>
<p><strong>Le problème des autres esprits.</strong> Tu n'as accès qu'à ta propre expérience. Que la douleur d'autrui ressemble à la tienne est une inférence, fondée sur la ressemblance des comportements et des systèmes nerveux. Elle est raisonnable chez un autre humain, moins évidente chez un mammifère, hasardeuse chez un poulpe, dont le système nerveux est en grande partie réparti dans les bras.</p>
<p><strong>L'absence d'unité.</strong> Il n'existe aucune mesure objective de l'intensité d'une expérience. Les échelles de douleur sont déclaratives. On ne peut pas additionner.</p>
<p><strong>Le refus de principe.</strong> Beaucoup tiennent la comparaison pour obscène, parce qu'elle semble mettre un prix sur ce qui n'en a pas. L'objection est respectable, mais elle a un coût : refuser de comparer, c'est laisser le poids relatif se décider par la visibilité, l'émotion et la proximité. Ce n'est pas un refus d'arbitrer, c'est un arbitrage par défaut.</p>

<h4>Ce qu'on sait quand même</h4>
<p>Il y a des éléments plus solides qu'on ne le croit, et ils dessinent une méthode.</p>
<p>Le <strong>substrat partagé</strong> : les mécanismes de la nociception sont très conservés dans l'évolution — mêmes neurotransmetteurs, mêmes opioïdes endogènes. Un vertébré soulagé par un analgésique qui nous soulage est une donnée, pas une projection.</p>
<p>La distinction entre la <strong>nociception</strong> (la détection d'un dommage, automatique) et la <strong>douleur</strong> (l'expérience désagréable). La première existe chez des organismes très simples et ne prouve rien. La seconde exige une intégration centrale. L'écart entre les deux est ce qui rend le débat possible : un réflexe de retrait n'est pas une preuve de souffrance.</p>
<p>Les <strong>indicateurs comportementaux</strong> : un animal qui, après une blessure, choisit spontanément une nourriture contenant un analgésique, qui modifie ses arbitrages coût-bénéfice, qui montre des biais de jugement pessimistes après un stress — ces comportements excèdent le réflexe. Ils ont été documentés chez les poissons, les crustacés décapodes et les céphalopodes, ce qui a conduit le Royaume-Uni à les inclure dans sa législation sur le bien-être animal en 2022, sur la base d'une revue de preuves commandée à la London School of Economics.</p>
<p>Et un fait d'échelle qu'il faut regarder en face si l'on veut répondre à ton « à quel point » : l'élevage mondial porte sur des dizaines de milliards d'animaux terrestres par an, et un nombre d'animaux aquatiques supérieur d'un ordre de grandeur. Même en attribuant à chaque individu un poids moral très inférieur à celui d'un humain, le produit reste considérable — c'est la structure de l'argument, et c'est elle qui le rend inconfortable.</p>

<h4>Les trois positions sérieuses</h4>
<p>Pour que tu puisses répondre à « à quel point » sans faire le perroquet.</p>
<p><strong>L'égalitarisme de la souffrance</strong> (Singer) : une quantité donnée de souffrance compte également quelle que soit l'espèce qui l'éprouve. Traiter autrement est un spécisme, structurellement analogue au racisme. Attention à ne pas déformer la position : Singer ne dit pas qu'un cochon vaut un humain, il dit qu'une douleur égale compte également — et il admet que tuer un être capable de se projeter dans l'avenir lèse davantage que tuer un être qui en est incapable.</p>
<p><strong>La position par degrés</strong> : la capacité d'éprouver varie selon la complexité du système nerveux, donc le poids moral aussi. C'est la position majoritaire, et sa difficulté est d'assumer le classement qu'elle implique.</p>
<p><strong>Le refus du cadre</strong> : Christine Korsgaard soutient que l'erreur est de penser en quantités. Ce qui compte n'est pas une somme de souffrance mais le fait qu'il existe des êtres pour qui les choses importent, et chacun est une fin en soi. On ne compare pas des totaux : on reconnaît ou non une revendication.</p>

<h4>La violence psychologique</h4>
<p>Ta seconde question est la même appliquée à l'humain, et elle a une réponse empirique plus nette que tu ne l'imagines.</p>
<p>La distinction entre souffrance physique et psychologique ne tient pas au niveau des mécanismes : l'exclusion sociale active des régions cérébrales qui traitent la composante affective de la douleur physique, et l'effet du paracétamol sur la douleur sociale a été observé expérimentalement. Ce n'est pas une métaphore.</p>
<p>Sur la durée, la hiérarchie s'inverse même, et c'est le point important : la douleur aiguë passe, et l'adaptation hédonique est puissante — les travaux classiques de Brickman sur les paraplégiques montrent un retour partiel du niveau de satisfaction après quelques mois. En revanche, les dommages psychologiques chroniques s'adaptent mal : l'humiliation répétée, le harcèlement, l'imprévisibilité d'un environnement menaçant produisent des effets durables, mesurables sur la santé physique elle-même. La littérature sur les expériences adverses de l'enfance montre une association forte entre maltraitance psychologique et pathologies somatiques à l'âge adulte.</p>
<p>Un facteur ressort partout comme déterminant : <strong>le contrôle</strong>. Une douleur prévisible et maîtrisable est bien mieux tolérée qu'une douleur identique imprévisible. C'est le résultat des travaux sur l'impuissance apprise, et il éclaire ta question initiale sur les animaux — une part importante de ce qui est en cause dans l'élevage intensif n'est pas la douleur aiguë mais la privation durable de toute possibilité d'agir sur son environnement.</p>
<p>Donc, si tu veux une réponse courte à « à quel point ça compte » : <strong>la violence psychologique compte autant, et sur la durée souvent davantage, parce qu'elle s'adapte mal et qu'elle retire le contrôle.</strong> Le droit a mis du temps à le reconnaître — le harcèlement moral n'est entré dans le code du travail français qu'en 2002 — mais il l'a fait.</p>

<h4>La méthode, quand on doit comparer</h4>
<p>Trois outils, avec leurs limites, parce que tu les rencontreras professionnellement.</p>
<p>Les <strong>années de vie ajustées par la qualité</strong>, utilisées par les systèmes de santé pour arbitrer. Elles permettent de comparer, et elles sont critiquées pour désavantager systématiquement les personnes handicapées, dont la vie est pondérée à la baisse par construction.</p>
<p>Les <strong>préférences révélées</strong> : observer ce que les gens acceptent de payer pour éviter un état. Utile, mais biaisé par les moyens de chacun.</p>
<p>Les <strong>comparaisons intrapersonnelles</strong>, le plus solide : demander à une même personne de comparer deux états qu'elle a vécus. On évite le problème de l'accès aux autres esprits, mais on ne peut agréger qu'avec précaution.</p>
<p>Et la règle qui vaut pour les trois : <strong>une comparaison explicite et critiquable vaut mieux qu'un arbitrage implicite.</strong> Quand quelqu'un refuse de chiffrer au nom de la dignité, il ne supprime pas l'arbitrage, il le rend inattaquable. C'est vrai en santé publique, c'est vrai en politique animale, et ce sera vrai dans ton métier le jour où tu devras mettre un prix sur un risque que personne ne veut nommer.</p>
`,
question: "Tu as sûrement une intuition sur le poids relatif d'une souffrance animale et d'une souffrance humaine. Essaie de l'écrire sous forme de rapport, même approximatif. Si l'exercice te répugne, demande-toi ce que ta répugnance protège — et quel arbitrage elle laisse se faire à ta place.",
plus: "Peter Singer, <em>La libération animale</em> (1975) — à lire dans le texte, il est systématiquement déformé · Christine Korsgaard, <em>Fellow Creatures</em> (2018) — la meilleure objection kantienne au cadre quantitatif · Birch et al., rapport LSE sur la sentience des céphalopodes et décapodes (2021) · Naomi Eisenberger, sur le recouvrement neuronal entre douleur sociale et douleur physique"
},
{
id: "tk-ontologie",
titre: "Ontologiquement",
sous: "Le mot le plus mal employé du vocabulaire philosophique, et comment t'en servir correctement",
note: "Comment utiliser le mot « ontologiquement » ?",
src: "Tes notes du 4 décembre 2026",
min: 9,
corps: `
<p>Réponse courte : <strong>« ontologiquement » veut dire « du point de vue de ce qui existe », et non « fondamentalement », « par nature » ou « intrinsèquement ».</strong> Dans quatre emplois sur cinq que tu entendras, le mot sert d'intensificateur pour donner du poids à une phrase banale. C'est reconnaissable, et c'est coûteux : un interlocuteur qui connaît le terme entend immédiatement que tu ne le maîtrises pas.</p>

<h4>Ce que le mot désigne</h4>
<p>L'ontologie est la partie de la métaphysique qui porte sur ce qui existe et sur les manières d'exister. Elle répond à des questions comme : les nombres existent-ils, ou sont-ils des fictions utiles ? Une entreprise est-elle une entité ou seulement un ensemble de contrats ? Y a-t-il des propriétés, ou seulement des choses ?</p>
<p>Le mot vient du grec <em>ta onta</em>, les étants, et <em>logos</em>, le discours. Quine lui a donné sa formulation moderne dans « On What There Is » (1948), avec un critère resté célèbre : l'ontologie d'une théorie est l'ensemble des entités qu'il faut supposer existantes pour que ses énoncés soient vrais.</p>
<p>La distinction utile est triple, et retiens-la, elle te servira à placer le mot juste :</p>
<p><strong>Ontologique</strong> : ce qui concerne l'existence et la nature de ce qui est. <strong>Épistémique</strong> : ce qui concerne notre connaissance de cela. <strong>Axiologique</strong> : ce qui concerne sa valeur. Trois registres, trois mots. La plupart des usages fautifs d'« ontologiquement » auraient dû être « épistémiquement » ou simplement « fondamentalement ».</p>

<h4>Les emplois corrects</h4>
<p><strong>Pour opposer une différence de nature à une différence de degré.</strong> C'est l'usage le plus fréquent et le plus défendable. « La différence entre un humain et un chimpanzé est-elle ontologique ou seulement de degré ? » La question est claire : y a-t-il deux types d'êtres, ou un continuum ? Darwin répond continuum, la tradition thomiste répond deux types. L'enjeu est réel, le mot est à sa place.</p>
<p><strong>Pour dire qu'une entité n'existe pas indépendamment.</strong> « Une dette n'a pas d'existence ontologique autonome : elle est un rapport entre deux parties. » On affirme que la chose n'est pas une substance mais une relation. C'est précisément ce que le mot permet de dire.</p>
<p><strong>Pour qualifier un engagement théorique.</strong> « Ce modèle a un coût ontologique élevé : il suppose l'existence d'entités inobservables. » Usage quinien, impeccable.</p>
<p><strong>Dans la distinction de Heidegger</strong>, si tu la mobilises : <em>ontique</em> désigne les énoncés sur les êtres particuliers, <em>ontologique</em> ceux sur l'être lui-même. C'est un sens technique et local ; ne l'emploie que si tu travailles dans ce cadre, parce qu'il ne recouvre pas l'usage analytique.</p>

<h4>Les emplois fautifs</h4>
<p><strong>Comme intensificateur.</strong> « Nous sommes ontologiquement différents. » Si cela veut dire « très différents », le mot est un ornement. S'il veut dire « nous ne sommes pas le même type d'être », alors c'est une thèse forte, qu'il faut défendre.</p>
<p><strong>Confondu avec l'épistémique.</strong> « On ne peut pas ontologiquement savoir si… » — non. Savoir relève de l'épistémique. L'ontologie dit ce qui est, pas ce qui est connaissable.</p>
<p><strong>Comme synonyme d'« essentiellement ».</strong> « Le marché est ontologiquement instable. » Tu veux probablement dire que l'instabilité est une propriété structurelle, pas accidentelle. Dis « structurellement », ce sera plus précis et plus honnête.</p>
<p>Et puisque tu m'as écrit ailleurs que « l'exigence d'une théorie morale fait quelque chose à son effet ontologique » : cet emploi est justement de ce type. Ce que tu voulais dire est plus intéressant que ce que tu as écrit — à savoir que le caractère impraticable d'une théorie pourrait affecter son <em>statut</em>, sa prétention à décrire des obligations réelles. Formulé comme cela, c'est une vraie question, et elle est bien métaéthique plutôt qu'ontologique.</p>

<h4>Le test en deux questions</h4>
<p>Avant d'employer le mot, demande-toi : <strong>est-ce que je parle de ce qui existe, ou de quelque chose d'autre ?</strong> Et : <strong>si je remplace « ontologiquement » par « vraiment », ma phrase perd-elle quelque chose ?</strong> Si elle ne perd rien, retire le mot. Si elle perd quelque chose, tu es probablement dans un usage correct.</p>
<p>Un contre-exemple pour voir la différence. « Une société cotée est ontologiquement distincte de ses actionnaires » : correct, et c'est même une thèse juridique et philosophique défendable — la personnalité morale est un engagement ontologique du droit. « Le private equity est ontologiquement différent du public » : fautif, tu veux dire que les structures d'incitation diffèrent. Le premier parle d'existence, le second de fonctionnement.</p>

<h4>Pourquoi cela compte au-delà du vocabulaire</h4>
<p>Le mot a une vraie utilité, et c'est de forcer une clarification. Beaucoup de désaccords apparemment factuels sont en réalité ontologiques, et le rester sans le dire fait tourner la discussion à vide.</p>
<p>Prends le débat sur la personne, dont parle un autre de tes textes : savoir si le fœtus a droit à la vie suppose de savoir quel genre d'entité il est, et c'est une question ontologique, pas biologique. Les faits embryologiques sont connus de tous les participants ; c'est le statut qui est en jeu.</p>
<p>Ou, plus près de ton terrain : quand on discute de la valeur d'une entreprise, savoir si l'on évalue un flux de trésorerie, un ensemble d'actifs ou une position concurrentielle n'est pas une querelle de méthode mais un désaccord sur ce qu'on tient pour l'objet réel. C'est le genre de moment où nommer la question ontologique fait avancer la discussion au lieu de l'enliser — et c'est le seul vrai usage du mot : un outil de désambiguïsation, pas un rehausseur de prestige.</p>
`,
question: "Reprends un désaccord récent que tu n'as pas réussi à trancher. Était-ce un désaccord sur les faits, sur ce qui existe, ou sur ce qui a de la valeur ? Les trois se discutent, mais pas avec les mêmes arguments — et la plupart des conversations qui tournent en rond confondent les registres.",
plus: "W. V. O. Quine, « On What There Is » (1948) — vingt pages, le point de départ de l'ontologie analytique · Rudolf Carnap, « Empiricism, Semantics, and Ontology » (1950), la réponse qui distingue questions internes et externes · Martin Heidegger, <em>Être et Temps</em> (1927), § 1-4, pour la distinction ontique/ontologique"
},

{
id: "tk-secularisme",
titre: "Dieu est laïque",
sous: "L'argument théologique en faveur de la séparation, et ce qu'il a coûté à ceux qu'il a libérés",
note: "Secularism — God is a secularist because he wants people to freely choose him. Les Juifs ont bénéficié du sécularisme.",
src: "Tes notes du 4 décembre 2026",
min: 12,
corps: `
<p>Tes deux notes se tiennent, et elles forment ensemble l'argument le plus solide en faveur de la laïcité : <strong>la séparation n'est pas une concession arrachée à la religion, c'est une position que la théologie peut défendre pour ses propres raisons</strong> — et son principal bénéficiaire historique, en Europe, a été la minorité juive. Il faut ajouter la troisième partie, que ta note ne dit pas : ce bénéfice a eu un prix, et il s'est révélé réversible.</p>

<h4>L'argument de la foi contrainte</h4>
<p>Ta formule — Dieu veut qu'on le choisisse librement — a une longue généalogie, et elle n'est pas d'origine laïque mais protestante dissidente.</p>
<p>La version la plus serrée est de <strong>John Locke</strong>, dans la <em>Lettre sur la tolérance</em> (1689), et elle a deux temps. Premier temps : la croyance n'est pas volontaire. On ne peut pas décider de croire, comme on ne peut pas décider de trouver une chose drôle. Le magistrat peut donc contraindre les actes, jamais l'assentiment intérieur. Second temps, qui est le vrai argument théologique : <strong>Dieu ne peut vouloir qu'une foi sincère</strong>, et la contrainte ne produit que des conformités extérieures. Une Église d'État ne fabrique pas des croyants, elle fabrique des hypocrites. L'intolérance est donc contre-productive au regard de la fin même qu'elle prétend servir.</p>
<p>Avant Locke, <strong>Roger Williams</strong>, pasteur banni du Massachusetts, fonde Rhode Island en 1636 sur le principe d'une séparation qu'il justifie par un souci de pureté de l'Église : c'est le pouvoir civil qui corrompt la foi en s'en mêlant, et non l'inverse. L'image du « mur de séparation » lui est antérieure de plus d'un siècle à Jefferson. <strong>Pierre Bayle</strong>, huguenot réfugié, ajoute dans son <em>Commentaire philosophique</em> (1686) l'argument de la conscience errante : celui qui se trompe en toute sincérité doit être respecté, parce que personne ne dispose d'un critère extérieur permettant de distinguer, de l'extérieur, la vraie conviction de l'erreur convaincue.</p>
<p>Et il y a un argument proprement théologique, souvent nommé la défense du libre arbitre : si Dieu a créé des êtres capables de le refuser, c'est que le choix non contraint fait partie de ce qui a de la valeur. Contraindre, c'est détruire ce qu'on voulait obtenir. Dostoïevski en donne la version littéraire la plus forte dans le Grand Inquisiteur, où c'est l'Inquisiteur, non le Christ, qui veut soulager les hommes du fardeau de la liberté.</p>
<p><strong>La limite à connaître</strong>, parce qu'on te l'opposera : Locke exclut explicitement les athées de la tolérance, au motif que leurs serments n'engagent pas, et il exclut les catholiques comme sujets d'une puissance étrangère. Sa tolérance est une tolérance entre protestants. L'argument est meilleur que son auteur — ce qui arrive souvent — mais ne le présente pas comme un plaidoyer pour la laïcité moderne.</p>

<h4>Ce que la sécularisation a apporté aux Juifs</h4>
<p>Ta seconde note est exacte, et plus encore qu'on ne le dit généralement. Dans un ordre politique où la citoyenneté dépend de la confession, une minorité religieuse est structurellement exclue : non par malveillance particulière, mais par la logique même du système. La neutralisation confessionnelle de l'État est la seule opération qui rend l'inclusion possible.</p>
<p>Les faits sont nets. La France émancipe les Juifs par décret de l'Assemblée nationale le <strong>27 septembre 1791</strong>, premier pays d'Europe à le faire — et le débat de décembre 1789 contient la formule qui résume toute l'ambiguïté de l'opération, celle de Clermont-Tonnerre : « Il faut tout refuser aux Juifs comme nation et tout leur accorder comme individus. » Aux États-Unis, la lettre de Washington à la congrégation hébraïque de Newport (1790) énonce que le gouvernement n'accorde pas une tolérance mais reconnaît un droit. L'émancipation suit ensuite les armées françaises, est partiellement défaite après 1815, puis reprise ; l'Allemagne unifiée l'achève en 1871.</p>
<p>La contrepartie est ce que les historiens appellent le <strong>marché de l'émancipation</strong>, et ton intuition doit en tenir compte. Les droits individuels sont accordés contre la dissolution de l'autonomie communautaire : fin des juridictions rabbiniques, fin de la communauté comme corps politique reconnu. Napoléon convoque en 1806-1807 une assemblée de notables puis un Grand Sanhédrin à qui il pose douze questions destinées à vérifier que la loi juive ne fait pas obstacle à la loi française. Le consistoire qui en sort organise le culte sur le modèle d'une administration d'État.</p>
<p>Le débat interne qui s'ensuit est d'une grande qualité, et il vaut mieux que son résumé habituel. <strong>Moses Mendelssohn</strong>, dans <em>Jérusalem</em> (1783), soutient que le judaïsme est <em>mieux</em> armé que le christianisme pour la séparation, parce qu'il ne prescrit aucun dogme à croire mais une loi à pratiquer, et qu'il n'a donc rien à demander à la contrainte publique. À l'inverse, les critiques du modèle — de part et d'autre — observent que l'État neutre n'est jamais aussi neutre qu'il le prétend : le calendrier, les jours de repos, les règles alimentaires et vestimentaires portent la trace de la majorité, de sorte que la neutralité procédurale produit des coûts inégaux selon les confessions. C'est un argument empirique, vérifiable au cas par cas, et il n'est pas réfuté par le principe.</p>
<p>Et il faut dire la suite. L'émancipation n'a pas protégé : les communautés les plus intégrées d'Europe, celles d'Allemagne et de France, ont été détruites entre 1933 et 1945, et le statut des Juifs de Vichy a été promulgué par un État qui s'était pourtant construit sur l'universalisme des droits. Hannah Arendt en tire la conclusion la plus dure : des droits garantis par une appartenance nationale cessent d'exister au moment où cette appartenance est retirée. La sécularisation a été une condition nécessaire de l'égalité ; elle n'en a pas été une garantie.</p>

<h4>Les deux laïcités, et pourquoi la distinction est utile</h4>
<p>Un point à maîtriser si tu veux discuter de cela proprement, parce que la confusion est générale.</p>
<p>Le modèle américain — établi par le premier amendement et développé par la jurisprudence — protège l'État de l'Église et l'Église de l'État, avec pour résultat une religiosité élevée et une neutralité procédurale. Le modèle français, issu de la loi de 1905, naît d'un conflit avec une Église puissante et vise la neutralisation de l'espace public, avec une attitude plus restrictive sur l'expression religieuse visible. Les deux se disent laïques et ne font pas la même chose.</p>
<p>D'où une question qui ne se tranche pas d'un principe : <strong>la neutralité consiste-t-elle à ignorer les différences religieuses ou à les accommoder ?</strong> Un État qui ignore produit des effets inégaux, puisque ses règles par défaut épousent les habitudes majoritaires. Un État qui accommode doit définir ce qui mérite accommodement, donc juger de la sincérité et de l'importance des croyances — exactement ce que la neutralité voulait éviter. C'est une tension réelle, pas un défaut de mise en œuvre.</p>

<h4>Comment te servir de cet argument</h4>
<p>Il est rhétoriquement précieux, pour une raison simple : <strong>il est interne.</strong> Face à un interlocuteur religieux, l'argument laïque habituel — « l'État doit être neutre parce que les croyances sont privées » — présuppose déjà ce qu'il veut démontrer et ne convainc personne. L'argument de Locke part de prémisses que le croyant accepte : Dieu veut une foi sincère, la contrainte ne produit pas de sincérité, donc la contrainte religieuse est théologiquement défectueuse. Rien n'y suppose le scepticisme.</p>
<p>Prends l'objection sérieuse en retour, parce qu'elle existe. Elle ne dit pas que la contrainte produit la foi ; elle dit qu'une société ne transmet ses valeurs que par des institutions, et qu'un État réellement neutre laisse un vide où s'installe non pas le choix libre mais l'indifférence et le marché. Dans les termes d'Alasdair MacIntyre, la neutralité libérale n'est pas une absence de position mais une position parmi d'autres, qui privilégie l'autonomie individuelle comme bien suprême. La réponse n'est pas de nier cela — c'est largement vrai — mais de soutenir que c'est le moins mauvais arrangement entre des gens qui ne s'accordent pas sur le bien, ce qui est précisément l'argument de Rawls sur le fait du pluralisme raisonnable.</p>
`,
question: "L'argument « Dieu veut qu'on le choisisse librement » implique que la contrainte religieuse est un mauvais moyen. Implique-t-il aussi que l'éducation religieuse des enfants en est un ? Si tu réponds non, dis où passe la ligne — et vérifie que ta réponse ne dépend pas seulement de ce que tes parents ont fait.",
plus: "John Locke, <em>Lettre sur la tolérance</em> (1689) — court, et l'argument théologique y est explicite · Moses Mendelssohn, <em>Jérusalem</em> (1783) · Hannah Arendt, <em>Les origines du totalitarisme</em>, le chapitre sur le déclin de l'État-nation et la fin des droits de l'homme · Charles Taylor, <em>L'âge séculier</em> (2007), sur ce que « séculier » veut dire au juste"
},

{
id: "tk-medecines",
titre: "Ce qui marche quand rien ne marche",
sous: "Médecines parallèles : séparer l'effet du remède, l'effet du rite et le cours naturel de la maladie",
note: "Creuser les médecines parallèles.",
src: "Tes notes du 4 décembre 2026",
min: 12,
corps: `
<p>La question utile n'est pas « est-ce que ça marche », parce que la réponse est : <strong>les patients vont souvent mieux, et le remède n'y est généralement pour rien.</strong> Ce n'est pas une pirouette rhétorique, c'est la distinction sur laquelle repose toute la méthodologie de l'essai clinique, et elle est plus intéressante que le débat habituel.</p>

<h4>Les quatre raisons d'aller mieux sans traitement actif</h4>
<p>Pour évaluer n'importe quelle thérapeutique, il faut soustraire quatre effets. C'est tout le problème.</p>
<p><strong>L'histoire naturelle de la maladie.</strong> La plupart des affections pour lesquelles on consulte en médecine parallèle sont auto-limitées — rhume, lombalgie aiguë, troubles fonctionnels — ou évoluent par poussées. Si l'on consulte au pic, l'amélioration suivante ne doit rien au traitement. C'est le mécanisme principal, et le plus sous-estimé.</p>
<p><strong>La régression vers la moyenne.</strong> On consulte quand les symptômes sont au plus fort ; statistiquement, la mesure suivante sera plus proche de la moyenne, quoi qu'on fasse. Tout traitement administré au moment du pic paraît efficace.</p>
<p><strong>L'effet placebo, au sens strict.</strong> Il est réel et mesurable, mais son domaine est borné : il agit sur les symptômes rapportés — douleur, nausée, fatigue, anxiété — et non sur les marqueurs objectifs. Un essai sur l'asthme a mis cette dissociation en évidence de façon nette : les patients sous placebo rapportaient une amélioration comparable à celle obtenue sous bronchodilatateur, alors que leur fonction respiratoire mesurée ne s'améliorait pas. <strong>Le placebo change ce qu'on éprouve, pas ce qu'on a.</strong> Un fait remarquable toutefois : les études de placebo en ouvert, menées notamment par Ted Kaptchuk à Harvard, suggèrent un effet persistant même lorsque le patient sait qu'il reçoit un placebo — ce qui déplace l'explication du mensonge vers le rituel et l'attention.</p>
<p><strong>L'effet du cadre thérapeutique.</strong> Une consultation d'une heure, un praticien qui écoute, une explication qui donne forme au symptôme, un rituel. Ce n'est pas rien, et la médecine conventionnelle le fournit mal : la durée moyenne d'une consultation de généraliste en France est de l'ordre d'un quart d'heure. C'est, à mon avis, le vrai moteur du succès des médecines parallèles, et c'est un diagnostic sur l'offre conventionnelle autant que sur la demande.</p>

<h4>Ce que disent les données, par pratique</h4>
<p>Ne traite pas l'ensemble comme un bloc : les niveaux de preuve diffèrent radicalement.</p>
<p><strong>L'homéopathie.</strong> C'est le cas le plus clair, parce qu'il n'y a pas seulement absence de preuve d'efficacité, il y a un problème de plausibilité physique. Une dilution centésimale au trentième rang correspond à un facteur 10<sup>-60</sup>, soit bien au-delà du nombre d'Avogadro (6,022 × 10<sup>23</sup>) : il ne reste statistiquement aucune molécule de principe actif. L'hypothèse de la « mémoire de l'eau », publiée par Benveniste dans <em>Nature</em> en 1988, n'a pas résisté aux tentatives de réplication. Du côté clinique, la méta-analyse de Shang et al. dans le <em>Lancet</em> (2005) concluait que les effets observés étaient compatibles avec un effet placebo, et la revue du conseil australien de la recherche médicale (NHMRC, 2015) n'a identifié aucune affection pour laquelle l'efficacité soit établie par des preuves fiables. La France a achevé en 2021 le déremboursement progressif décidé en 2019.</p>
<p><strong>L'acupuncture.</strong> Dossier plus nuancé, et plus instructif. Les essais comparant l'acupuncture à l'absence de traitement montrent des effets sur la douleur chronique ; ceux qui la comparent à une acupuncture factice — aiguilles hors points, ou aiguilles rétractables — montrent des différences faibles, souvent non significatives cliniquement. L'interprétation standard : le dispositif produit un effet, la théorie des méridiens n'est pas ce qui le produit. Un résultat frappant des grands essais allemands sur la lombalgie : l'acupuncture réelle et l'acupuncture factice ont toutes deux surpassé le traitement conventionnel, sans se distinguer l'une de l'autre.</p>
<p><strong>Les manipulations vertébrales</strong> (ostéopathie, chiropraxie). Pour la lombalgie commune, les revues systématiques trouvent un bénéfice modeste, comparable aux autres prises en charge recommandées. Au-delà de cette indication, les prétentions se dégradent vite ; et les manipulations cervicales de haute vélocité portent un risque rare mais documenté de dissection artérielle.</p>
<p><strong>La phytothérapie.</strong> Le cas à part, et pour une bonne raison : les plantes contiennent des molécules actives — l'aspirine vient du saule, la digoxine de la digitale, le paclitaxel de l'if, l'artémisinine de l'armoise, pour laquelle Tu Youyou a reçu le Nobel en 2015. Il n'y a donc là aucune médecine parallèle : c'est de la pharmacologie, avec les mêmes questions de dose, d'interaction et de toxicité. Le millepertuis, par exemple, est un inducteur enzymatique puissant qui réduit l'efficacité de nombreux médicaments, dont les contraceptifs oraux.</p>

<h4>L'argument honnête des deux côtés</h4>
<p>Prends la meilleure version de chaque position, sinon la discussion ne vaut rien.</p>
<p><strong>Pour :</strong> si l'effet placebo est réel, s'il est renforcé par un rituel crédible, et si le patient souffre d'une affection bénigne ou d'un symptôme subjectif, alors prescrire une substance inerte dans un cadre attentif produit un bénéfice réel à faible risque. C'est un argument conséquentialiste cohérent, et il explique pourquoi beaucoup de médecins ont longtemps prescrit de l'homéopathie sans y croire.</p>
<p><strong>Contre :</strong> il y a trois coûts, et ils sont inégalement répartis.</p>
<p>Le premier est le <strong>report de soin</strong>. C'est le seul argument décisif. Une étude publiée dans le <em>Journal of the National Cancer Institute</em> en 2018 par Skyler Johnson et ses collègues a comparé des patients atteints de cancers curables ayant choisi exclusivement une médecine alternative à des patients traités conventionnellement : la survie du premier groupe était nettement inférieure. Et une autre publication de la même équipe a montré que l'usage de thérapies complémentaires était associé à une probabilité accrue de refuser un traitement conventionnel recommandé, ce refus expliquant la surmortalité. Le mécanisme n'est donc pas le remède inerte lui-même : c'est ce qu'il remplace.</p>
<p>Le deuxième est le <strong>coût du mensonge institutionnel</strong>. Faire rembourser et prescrire ce que l'on sait inerte abîme la relation de soin de manière diffuse : si le médecin peut prescrire ce qu'il sait inactif, le patient perd le moyen de savoir quand il est pris au sérieux.</p>
<p>Le troisième est la <strong>structure du système explicatif</strong>. Et c'est le point le plus intéressant intellectuellement. Les théories en question sont généralement construites de telle manière qu'aucune observation ne peut les contredire : l'échec se réinterprète en aggravation transitoire, en mauvaise observance, en blocage du patient. C'est le critère de Popper, et il est ici parfaitement opérant. Une pratique qui n'énonce aucune condition de son propre échec ne peut pas apprendre de ses erreurs, et c'est pour cela qu'elle ne progresse pas.</p>

<h4>Ce qu'il faut en retenir</h4>
<p>Trois choses, et la troisième est celle que les deux camps refusent d'entendre.</p>
<p><strong>Un.</strong> Distingue toujours « le patient va mieux » de « le traitement a agi ». La première proposition est souvent vraie, et ne soutient pas la seconde. C'est, structurellement, le même raisonnement que celui qui te fera distinguer la performance d'un fonds de la compétence de son gérant : un résultat positif n'identifie pas sa cause.</p>
<p><strong>Deux.</strong> L'argument qui compte n'est pas « c'est faux », il est « qu'est-ce que cela remplace ». Pour un mal de dos, probablement rien de grave. Pour un cancer curable, la réponse est documentée.</p>
<p><strong>Trois.</strong> Le succès de ces pratiques est un indicateur fiable d'un déficit réel : du temps, de l'écoute, une explication intelligible, une prise en charge des symptômes fonctionnels que la médecine conventionnelle traite mal parce qu'ils ne correspondent à aucune lésion. Tant que ce déficit existe, le dénoncer par des méta-analyses ne changera pas grand-chose à la demande. Ce qui marche dans les médecines parallèles n'est pas leur pharmacologie, c'est leur anthropologie — et cette partie-là, la médecine conventionnelle pourrait la reprendre sans rien céder sur les preuves.</p>
`,
question: "Tu as sûrement déjà constaté qu'un remède sans effet démontré t'avait soulagé. Essaie de reconstruire la séquence : à quel moment du symptôme as-tu pris le remède, et combien de temps l'épisode aurait-il duré sans rien ? C'est l'exercice qui rend l'histoire naturelle visible — et il est plus déstabilisant qu'une méta-analyse.",
plus: "Shang et al., « Are the clinical effects of homoeopathy placebo effects? », <em>The Lancet</em> (2005) · NHMRC australien, <em>Statement on Homeopathy</em> (2015) · Johnson SB et al., <em>JNCI</em> (2018) et <em>JAMA Oncology</em> (2018), sur la survie et le refus de traitement · Ted Kaptchuk, travaux sur le placebo en ouvert · Ben Goldacre, <em>Bad Science</em> (2008), chapitre sur l'homéopathie — pédagogique sur la méthodologie"
},

{
id: "tk-registre",
titre: "Tenir un registre",
sous: "Pourquoi « énorme » détonne dans une phrase soutenue, et comment supprimer les « euh »",
note: "Tics de langage « énormes » pas avec vocabulaire soutenu. Oublier le mot « intéressant ». Comment supprimer un « euhhh ». Ne pas être trop catégorique.",
src: "Tes notes du 4 décembre 2026",
min: 9,
corps: `
<p>Tes quatre notes relèvent du même problème, qui n'est pas un problème de vocabulaire mais de <strong>cohérence de registre</strong>. Une phrase est jugée sur son élément le plus bas, pas sur son élément le plus haut : un mot familier dans un énoncé soutenu ne se fond pas, il ressort, et il entraîne tout le reste avec lui.</p>

<h4>Le mécanisme de la rupture</h4>
<p>Le français distingue au moins quatre niveaux : familier, courant, soutenu, littéraire. Chaque niveau a non seulement son lexique mais sa syntaxe — la négation complète, l'inversion interrogative, le subjonctif après certaines conjonctions, l'évitement de « ça ».</p>
<p>« Énorme » n'est pas familier en soi : un déficit énorme est correct. Ce qui est familier, c'est son emploi <em>absolu</em> et <em>évaluatif</em> — « c'est énorme », au sens de remarquable ou scandaleux. L'intensificateur hyperbolique sans objet quantifiable est la marque du registre oral. D'où le diagnostic : <strong>le problème n'est pas le mot, c'est qu'il porte un jugement d'intensité sans contenu.</strong> La même faute se commet avec « incroyable », « délirant », « monstrueux », « dingue ».</p>
<p>Le remède n'est pas de monter d'un cran dans le dictionnaire — « colossal », « prodigieux » — parce que la pompe reste la même. Le remède est de <strong>nommer la grandeur en question</strong> : non pas « l'écart est énorme » mais « l'écart est de trois cents points de base ». Le registre soutenu n'est pas plus emphatique que le familier, il est plus précis ; c'est la précision qui produit l'effet de tenue, pas la rareté du mot.</p>

<h4>« Intéressant » et le vide évaluatif</h4>
<p>Ta deuxième note vise juste, et le défaut est plus coûteux que le premier. « Intéressant » ne dit rien sur l'objet : il dit seulement que tu as éprouvé quelque chose. Dans un entretien, il signale au mieux une politesse, au pire que tu n'as pas d'analyse disponible.</p>
<p>La discipline utile est de le remplacer par la raison pour laquelle la chose retient l'attention. « C'est intéressant » devient : <em>contre-intuitif</em>, <em>mal documenté</em>, <em>incompatible avec ce qu'on observe ailleurs</em>, <em>vrai mais inexploitable</em>, <em>plus robuste qu'il n'y paraît</em>. Chacune de ces formules est un jugement attaquable — c'est exactement ce qui fait sa valeur. Un adjectif qu'on ne peut pas contester n'a rien dit.</p>
<p>Même traitement pour la famille des mots-éponges : « problématique », « complexe », « pertinent », « impactant ». Test simple : <strong>si ton interlocuteur ne peut pas être en désaccord avec ton adjectif, retire-le.</strong></p>

<h4>Les « euh »</h4>
<p>Troisième note, et la plus technique. Les travaux de Herbert Clark sur les disfluences ont établi un point qui change la méthode : <strong>« euh » n'est pas un bruit, c'est un signal.</strong> Il occupe le tour de parole pendant que la planification se fait, et prévient l'interlocuteur qu'un délai arrive sans céder la main. On ne le supprime donc pas en se concentrant sur lui — il faut lui retirer sa fonction.</p>
<p>Trois moyens, par ordre d'efficacité.</p>
<p><strong>Le silence substitutif.</strong> Remplacer la syllabe par une pause. C'est contre-intuitif parce que le silence paraît interminable de l'intérieur, alors qu'il est à peine perçu de l'extérieur : une pause d'une seconde est inaudible pour l'auditeur et éternelle pour l'orateur. Un silence assumé passe pour de la maîtrise, un « euh » pour de l'hésitation — alors que les deux couvrent exactement la même opération mentale.</p>
<p><strong>Raccourcir les unités.</strong> Le « euh » apparaît surtout en milieu de phrase longue, au moment où la structure syntaxique entamée dépasse la planification disponible. Des phrases plus courtes réduisent la charge et donc les disfluences, sans aucun travail sur l'élocution.</p>
<p><strong>Préparer les transitions, pas le contenu.</strong> Les hésitations se concentrent aux articulations — début de réponse, changement de point. Avoir trois ou quatre formules d'enchaînement disponibles — « deux choses là-dessus », « je prends le second point d'abord » — élimine la majorité des occurrences, parce que ce sont ces moments-là, et non le contenu, qui créent le vide.</p>
<p>Un avertissement de méthode : s'enregistrer est désagréable et reste de loin le diagnostic le plus efficace, parce qu'on n'entend pas ses propres disfluences en parlant. Compte-les sur deux minutes, tu auras une mesure de départ. Et vise une réduction, pas zéro : un débit entièrement propre sonne récité.</p>

<h4>Ne pas être catégorique</h4>
<p>Quatrième note, et elle est en tension apparente avec les autres — le remède à la mollesse est la précision, pas la nuance ajoutée après coup.</p>
<p>La distinction à tenir est celle entre deux manières de ne pas être catégorique. La mauvaise consiste à amortir l'affirmation : « il me semble que ce serait peut-être plutôt… » On n'a alors rien dit, et on n'est pas moins exposé, seulement moins utile. La bonne consiste à <strong>affirmer nettement en bornant la portée</strong> : « sur la période 2015-2020, et pour les sociétés au-dessus de cinquante millions, l'écart est net ». La seconde est plus attaquable sur les faits et moins attaquable sur la forme ; c'est la seule qui soit professionnellement tenable.</p>
<p>La règle, qui vaut aussi bien en entretien qu'en comité : <strong>la nuance porte sur le périmètre de la thèse, jamais sur le degré de ton engagement envers elle.</strong> Dire « je ne suis pas sûr » sur un chiffre que tu ne connais pas est une force ; dire « je ne suis pas sûr » sur une analyse que tu viens de construire est un aveu que ton interlocuteur enregistrera.</p>
`,
question: "Enregistre-toi deux minutes sur une question que tu connais — par exemple pourquoi tu veux faire du private equity. Compte les « euh », les « intéressant » et les intensificateurs sans objet. Les trois chiffres sont ta ligne de base, et c'est le seul exercice de cette série qui donne un résultat mesurable en une semaine.",
plus: "Herbert Clark &amp; Jean Fox Tree, « Using <em>uh</em> and <em>um</em> in spontaneous speaking », <em>Cognition</em> (2002) · Jacqueline Picoche, <em>Dictionnaire étymologique du français</em>, pour sentir les niveaux de langue par l'origine des mots · Orwell, « Politics and the English Language » (1946), sur les adjectifs qui ne disent rien"
},
{
id: "tk-schellenberg",
titre: "L'argument de la dissimulation",
sous: "Schellenberg : le symétrique exact de ton « Dieu est laïque », et pourquoi il le tient pour une mauvaise réponse",
note: "Schellenberg, en lecture.",
src: "Ta demande du 4 décembre 2026",
min: 14,
corps: `
<p>Tu as déjà, sans le savoir, choisi ton camp dans ce débat. Ta note « Dieu veut qu'on le choisisse librement » est la <strong>réponse standard</strong> à l'argument de Schellenberg, elle porte un nom — la distance épistémique — et elle a son auteur, John Hick. L'intérêt de prendre l'argument par ce bout : tu ne découvres pas une position, tu découvres l'objection à la tienne.</p>

<h4>L'argument</h4>
<p>J. L. Schellenberg le publie en 1993 dans <em>Divine Hiddenness and Human Reason</em>, et en donne une version grand public en 2015. Sa forme mûre tient en quatre propositions.</p>
<p><strong>Un.</strong> S'il existe un Dieu parfaitement aimant, alors il est toujours <em>ouvert</em> à une relation personnelle consciente avec tout être fini capable d'en avoir une.</p>
<p><strong>Deux.</strong> Or une telle relation suppose la croyance en son existence : on ne peut pas entrer en relation consciente avec quelqu'un dont on ne croit pas qu'il existe.</p>
<p><strong>Trois.</strong> Il existe donc, s'il existe un Dieu aimant, aucune <strong>non-croyance non résistante</strong> — aucun cas de quelqu'un qui n'oppose aucune résistance, qui serait disposé à croire, et qui ne croit pas.</p>
<p><strong>Quatre.</strong> Mais de tels cas existent. Donc il n'existe pas de Dieu parfaitement aimant.</p>
<p>Le concept porteur est celui de la prémisse trois, et il faut le tenir fermement : il ne s'agit pas de l'athée militant, ni de celui qui refuse d'examiner la question. Il s'agit de la personne <strong>ouverte</strong>, qui chercherait volontiers, qui n'a aucun intérêt à ne pas croire, et chez qui la croyance ne se forme pas. Le chercheur sincère qui échoue. Schellenberg soutient que cette figure est commune, et qu'elle n'a aucune place dans un monde gouverné par un amour parfait.</p>

<h4>En quoi il est plus fort que le problème du mal</h4>
<p>C'est le point à retenir si tu veux t'en servir, et il est structurel.</p>
<p>Contre le problème du mal, le théiste dispose d'une manœuvre puissante : les biens de second ordre. La souffrance permet le courage, la compassion, la croissance morale ; on ne peut pas avoir un monde avec de la vertu réelle et sans adversité. L'argument devient alors une pesée de biens contre des maux, où chacun s'estime en position de juger — ce qui mène à l'impasse habituelle.</p>
<p>La dissimulation ne s'argumente pas ainsi, parce qu'elle ne porte pas sur un mal mais sur l'<strong>absence du bien supposé suprême</strong>. Le théiste ne peut pas dire que l'absence de relation avec Dieu permet un bien supérieur, puisque cette relation est présentée comme le bien le plus élevé qui soit. Toute justification devra soutenir que le plus grand bien doit être retardé pour un bien plus grand encore — ce qui est, dans les termes de la position, difficile à écrire sans se contredire.</p>
<p>Deuxième avantage : l'argument ne demande aucune quantification. Il suffit d'<strong>un seul</strong> non-croyant non résistant. Là où le problème du mal exige de montrer qu'il y a trop de souffrance, celui-ci ne demande qu'un cas.</p>

<h4>Les réponses, par ordre de sérieux</h4>
<p><strong>La distance épistémique</strong> — ta position. Hick, dans <em>Evil and the God of Love</em> (1966), soutient qu'une évidence écrasante de Dieu abolirait l'espace dans lequel une réponse libre est possible : il faut une ambiguïté du monde pour que la foi soit un acte et non une constatation. Michael Murray durcit l'argument : si l'existence de Dieu était manifeste, la motivation morale serait submergée par l'intérêt prudentiel — on serait bon par calcul.</p>
<p>La réponse de Schellenberg est frontale, et c'est elle qu'il faut que tu encaisses. <strong>Croire que quelqu'un existe n'ôte rien à la liberté de le refuser.</strong> Un enfant sait que son père existe et peut lui tourner le dos toute sa vie. La croyance n'est pas la soumission ; la littérature biblique elle-même suppose des êtres qui savent et refusent. Si la liberté exigeait l'ignorance de l'existence de l'autre, aucune relation humaine ne serait libre.</p>
<p><strong>Le théisme sceptique</strong> — Wykstra, Bergmann. Nous ne sommes pas en position d'évaluer les raisons d'un esprit infini ; de notre incapacité à voir un motif, il ne suit pas qu'il n'y en ait pas. C'est logiquement irréprochable, et le prix est élevé : le même mouvement interdit toute inférence théologique positive, et détruit par exemple les arguments du dessein.</p>
<p><strong>Paul Moser</strong>, et c'est à mon avis la meilleure réponse. Il distingue la connaissance de spectateur et la connaissance filiale : Dieu ne se montre pas à l'enquête neutre, parce que ce qui est visé n'est pas un assentiment propositionnel mais une transformation de la volonté. La dissimulation est alors <em>intentionnelle et pédagogique</em> — elle filtre, non par caprice, mais parce que l'objet ne se livre qu'à qui est prêt à être changé par lui. L'objection : cela redéfinit la non-croyance non résistante hors d'existence par définition, et rend la thèse invérifiable.</p>
<p><strong>Nier la prémisse quatre</strong> — personne n'est réellement non résistant. C'est la lecture de l'épître aux Romains, reprise par Calvin avec le <em>sensus divinitatis</em> et par Plantinga : la conscience de Dieu est innée et le péché l'étouffe. Position cohérente, et empiriquement très coûteuse : elle oblige à soutenir que tout chercheur sincère se trompe sur lui-même, ce qui ne se discute plus.</p>
<p><strong>Les biens du doute</strong> — Dougherty, Poston : l'ambiguïté permet des biens propres, la quête, la confiance sans preuve, la solidarité des incertains. Réponse : ces biens sont réels et il faudrait montrer qu'ils excèdent le bien de la relation elle-même.</p>

<h4>La prémisse que personne n'attaque, et qu'il faudrait attaquer</h4>
<p>Le maillon faible n'est pas là où on le cherche habituellement. C'est la <strong>prémisse deux</strong> : la relation exige-t-elle la croyance ?</p>
<p>Schellenberg l'estime évidente, et elle ne l'est pas tout à fait. On peut soutenir qu'une relation existe sans être reconnue — l'enfant adopté entretient un rapport réel avec un parent qu'il ignore. Surtout, on peut distinguer la <em>croyance</em> de la <strong>foi</strong> comprise comme un engagement pratique sous incertitude, position développée par Robert Audi et par les théoriciens de la <em>propositional faith</em> : on peut agir avec confiance sans assentiment doxastique, comme on peut miser sur un associé sans certitude. Si la foi n'exige pas la croyance, la prémisse deux tombe, et l'argument avec elle.</p>
<p>Notons au passage l'appui que l'argument emprunte à Locke, dont tu as la lecture : la croyance n'est pas volontaire. C'est ce qui rend la non-croyance non coupable, donc non résistante, donc inexplicable. Les deux textes tiennent ensemble : la même prémisse sert à fonder la tolérance chez l'un et à réfuter l'existence de Dieu chez l'autre.</p>

<h4>Comment t'en servir</h4>
<p>Trois remarques de pratique.</p>
<p><strong>Un.</strong> Si tu soutiens « Dieu veut un choix libre », on te répondra que la croyance n'est pas le choix. Anticipe-le : la version défendable de ta position n'est pas que l'évidence abolirait la liberté, mais qu'elle <em>modifierait la nature</em> de l'adhésion — ce qui est une thèse sur la qualité de la relation, non sur sa possibilité. C'est plus étroit, et c'est tenable.</p>
<p><strong>Deux.</strong> L'argument est plus propre que celui du mal parce qu'il ne demande pas de pesée. Dans un débat, c'est un avantage décisif : il n'y a rien à quantifier, donc rien à noyer.</p>
<p><strong>Trois.</strong> Le point vraiment intéressant n'est ni pour ni contre. C'est que les deux camps partagent une prémisse massive et non discutée : que le rapport à Dieu est de type <em>relationnel et personnel</em>. Un aristotélicien, un déiste ou un bouddhiste n'y sont pas engagés, et l'argument ne les atteint pas. Comme souvent, la force d'une objection mesure l'étroitesse de la cible qu'elle suppose.</p>
`,
question: "Essaie de décrire précisément ce que serait, pour toi, une évidence suffisante de l'existence de Dieu. Si tu n'arrives pas à l'écrire, l'argument de Schellenberg perd sa prise sur toi — et si tu y arrives, demande-toi pourquoi elle serait incompatible avec une réponse libre.",
plus: "J. L. Schellenberg, <em>Divine Hiddenness and Human Reason</em> (1993), et <em>The Hiddenness Argument</em> (2015) pour la version courte · John Hick, <em>Evil and the God of Love</em> (1966), sur la distance épistémique · Paul Moser, <em>The Elusive God</em> (2008) — la réponse la plus sérieuse · Daniel Howard-Snyder &amp; Paul Moser (dir.), <em>Divine Hiddenness: New Essays</em> (2002), les deux camps dans un même volume"
},

{
id: "tk-dpi",
titre: "DPI contre TVPI",
sous: "Pourquoi le TRI a cessé de compter, comment on le fabrique, et quoi regarder à la place",
note: "DPI contre TVPI, en lecture.",
src: "Ta demande du 4 décembre 2026",
min: 14,
corps: `
<p>Le déplacement des trois dernières années se résume à une phrase : <strong>les LP sont passés d'une métrique de taux à une métrique de caisse</strong>, parce qu'une métrique de taux se construit et qu'un virement bancaire ne se construit pas. Mais le DPI se fabrique aussi, par trois canaux, et c'est la partie que l'on dit moins.</p>

<h4>Les trois leviers du TRI</h4>
<p>Le TRI est sensible au calendrier, non au montant. Cela ouvre trois manœuvres parfaitement légales.</p>
<p><strong>Les lignes de souscription.</strong> Le fonds tire sur une facilité de crédit, finance l'acquisition, et n'appelle le capital des LP que plus tard. Le TRI démarre son horloge à l'appel de fonds : décaler l'appel de six à douze mois relève mécaniquement le TRI sans toucher d'un centime au multiple. L'ILPA recommande depuis 2017 de présenter le TRI <em>avec et sans</em> la facilité ; ce n'est pas systématiquement fait.</p>
<p>Le test, et tu peux le faire en dix minutes sur n'importe quel reporting : repositionne chaque appel de fonds à la date du tirage réel sur la facilité, recalcule, et lis l'écart. C'est l'effet de la ligne, isolé.</p>
<p><strong>L'ordre des sorties.</strong> Une sortie rapide en début de vie ancre le TRI à un niveau que la suite ne peut quasiment plus déplacer, parce que les flux tardifs sont fortement actualisés. D'où une pathologie réelle de gouvernance : un gérant qui optimise son TRI a intérêt à sortir tôt, y compris d'un actif dont la valeur continue de croître.</p>
<p>Chiffre-le, l'écart surprend. Sur un deal unique, le TRI est le multiple annualisé : <code>TRI = MOIC^(1/n) − 1</code>.</p>
<p>Un 2,0x en 3 ans : 2^(1/3) − 1 = 1,2599 − 1 = <strong>26,0 %</strong>.<br>
Un 3,0x en 7 ans : 3^(1/7) − 1 = 1,1699 − 1 = <strong>17,0 %</strong>.</p>
<p>Le premier affiche neuf points de TRI de plus et rend une fois et demie moins d'argent. Un LP qui classe ses gérants au TRI récompense la vitesse et finance la seconde ligne de son compte de résultat avec la première.</p>
<p><strong>La non-additivité.</strong> On ne fait pas la moyenne de deux TRI, et le TRI agrégé d'un portefeuille n'est pas celui de ses lignes. Tout tableau qui présente un TRI moyen par gérant est faux par construction ; seul le TRI des flux consolidés a un sens.</p>

<h4>Ce que mesure vraiment le TVPI</h4>
<p>TVPI = DPI + RVPI. La seconde composante est une <strong>opinion</strong>, celle du gérant sur la valeur d'actifs non cotés, encadrée par une politique de valorisation et un auditeur, et par définition non testée par le marché. Dans une période sans sorties, la part non réalisée gonfle, le TVPI tient, et le LP ne reçoit rien.</p>
<p>C'est exactement la configuration post-2022 : allongement des durées de détention, marché des sorties ralenti, appels de fonds qui continuent, distributions qui ne viennent pas. Les LP se sont retrouvés en flux de trésorerie net négatif pendant plusieurs exercices, incapables de financer leurs nouveaux engagements avec le produit des anciens. D'où le basculement : la seule question devenue discriminante est <em>combien avez-vous rendu</em>, et le DPI a pris la place que le TRI occupait dans les présentations.</p>

<h4>Les trois façons de fabriquer du DPI</h4>
<p>C'est la partie qu'on omet quand on célèbre le retour du cash-on-cash. Le DPI est plus difficile à construire que le TRI, pas impossible.</p>
<p><strong>Les financements adossés à la valeur du portefeuille.</strong> Le fonds emprunte contre sa NAV et distribue le produit. Le LP reçoit un virement, le DPI monte, aucun actif n'a été cédé : on a converti du non réalisé en distribution au moyen d'un levier logé au niveau du fonds. L'ILPA a publié en 2024 une guidance sur ces facilités qui recommande, notamment, le consentement du comité consultatif préalablement à toute facilité destinée à financer des distributions, et la communication de la taille, du coût, de la structure et des obligations pesant sur les LP.</p>
<p><strong>Les véhicules de continuation.</strong> Le gérant vend un actif à un véhicule qu'il sponsorise lui-même : la cession est réelle juridiquement, le DPI du fonds d'origine augmente, et l'exposition économique au même actif demeure dans la famille. C'est le sujet de l'autre lecture.</p>
<p><strong>Les recapitalisations à effet de levier.</strong> On réendette la participation pour verser un dividende. Même mécanique : distribution aujourd'hui, risque accru demain, DPI amélioré pour la levée du fonds suivant.</p>
<p>Le test est le même dans les trois cas, et il tient en une question : <strong>le DPI est-il adossé à une cession à un tiers non affilié ?</strong> Si non, on lit un transfert de calendrier, pas une performance.</p>

<h4>La bonne mesure : la comparaison au marché coté</h4>
<p>La réponse technique à « ce gérant a-t-il créé de la valeur » n'est ni le TRI ni le DPI, c'est le <strong>PME</strong> : qu'aurait rapporté le même échéancier de flux investi dans un indice coté ?</p>
<p>La version de Kaplan et Schoar (2005) est un simple rapport de deux sommes capitalisées à la date finale :</p>
<p><code>PME = Σ [ D_t × (I_T / I_t) ] / Σ [ C_t × (I_T / I_t) ]</code></p>
<p>où C_t sont les appels de fonds, D_t les distributions, I_t le niveau de l'indice à la date du flux, I_T à la date d'arrêté. Au-dessus de 1, le fonds a battu l'indice. Deux points de méthode qui font toute la différence : la <strong>NAV résiduelle doit être traitée comme une distribution terminale</strong>, sans quoi un fonds jeune paraît catastrophique ; et le choix de l'indice n'est pas neutre — un small cap français se compare mal au S&amp;P 500.</p>
<p>Les formules prêtes à coller, avec dates en A, appels en B (positifs), distributions en C, niveau d'indice en D, et l'indice d'arrêté en <code>$D$2</code> :</p>
<p><code>DPI &nbsp;=SOMME(C:C)/SOMME(B:B)</code><br>
<code>RVPI &nbsp;=NAV/SOMME(B:B)</code><br>
<code>TRI &nbsp;=TRI.PAIEMENTS(flux;dates)</code> — en anglais <code>=XIRR(...)</code>, les appels en négatif<br>
<code>PME &nbsp;=SOMMEPROD(C2:C500*($D$2/D2:D500))/SOMMEPROD(B2:B500*($D$2/D2:D500))</code></p>
<p>Et le <strong>Direct Alpha</strong> (Gredil, Griffiths et Stucke, 2014), qui donne la surperformance en points de pourcentage annuels plutôt qu'en ratio : capitalise chaque flux par <code>I_T/I_t</code>, puis prends le TRI de la série ainsi ajustée.</p>
<p><code>=TRI.PAIEMENTS(flux_ajustés;dates)</code></p>
<p>Le résultat se lit directement : 400 points de base signifient quatre points d'excès annuel sur l'indice retenu. C'est la métrique à présenter quand on te demande si la prime d'illiquidité a été payée.</p>

<h4>Ce qu'il faut regarder, dans l'ordre</h4>
<p><strong>Le DPI par millésime</strong>, jamais en agrégé — un DPI global mélange des fonds de 2012 et de 2022 et ne dit rien.</p>
<p><strong>La source du DPI</strong> : cessions à des tiers, ou facilités, continuations et recapitalisations. Pose la question explicitement ; elle est légitime et la réponse est instructive, y compris quand elle tarde.</p>
<p><strong>Le TVPI décomposé</strong>, avec l'âge moyen de la part non réalisée. Un RVPI élevé sur des actifs détenus depuis sept ans n'est pas la même chose qu'un RVPI élevé sur des actifs de deux ans.</p>
<p><strong>Le PME et le Direct Alpha</strong>, sur un indice que tu choisis, pas celui du gérant.</p>
<p><strong>Le TRI en dernier</strong>, et avec la correction de la ligne de souscription. Non parce qu'il est faux — il répond correctement à une question précise, celle du rendement temporel des flux — mais parce que c'est la métrique la plus facile à présenter sous son meilleur jour, et donc la moins informative sur celui qui te la présente.</p>
`,
question: "Prends un reporting de fonds que tu peux consulter. Calcule le DPI par millésime, puis demande d'où vient le DPI du millésime le plus flatteur. Si la réponse mélange des cessions, une facilité adossée à la NAV et un véhicule de continuation, tu viens d'apprendre à lire un track record.",
plus: "Steven Kaplan &amp; Antoinette Schoar, « Private Equity Performance: Returns, Persistence, and Capital Flows », <em>Journal of Finance</em> (2005) — l'article du PME · Oleg Gredil, Barry Griffiths, Rüdiger Stucke, « Benchmarking Private Equity: The Direct Alpha Method » (2014) · ILPA, guidance sur les lignes de souscription (2017) et sur les facilités adossées à la NAV (2024) · Ludovic Phalippou, <em>Private Equity Laid Bare</em> — hostile, et techniquement solide sur les métriques"
},

{
id: "tk-continuation",
titre: "Vendre à soi-même",
sous: "Les fonds de continuation : la machinerie du conflit d'intérêts, et ce que l'ILPA vient d'en dire",
note: "Les fonds de continuation, en lecture.",
src: "Ta demande du 4 décembre 2026",
min: 15,
corps: `
<p>Un véhicule de continuation est une opération dans laquelle <strong>le gérant est des deux côtés de la table</strong> : il conseille le vendeur, qui est son propre fonds, sponsorise l'acheteur, qui est son nouveau véhicule, choisit l'actif transféré, influence le prix et négocie ses futures conditions économiques. Tout le reste — gouvernance, opinion d'équité, processus concurrentiel — consiste à rendre ce conflit supportable. Il ne se supprime pas.</p>
<p>Et le calendrier est bon pour toi : l'<strong>ILPA a publié le 20 octobre 2026</strong> une refonte complète de sa doctrine, <em>Continuation Vehicles: Advancing Alignment Through Best Practices</em>, qui remplace la guidance de mai 2023. Tu arrives chez un investisseur de plateforme six semaines après la publication du texte qui sert désormais de référence aux LP. C'est à lire avant mars.</p>

<h4>Le mécanisme</h4>
<p>Le gérant transfère un ou plusieurs actifs du fonds arrivé en fin de vie vers un véhicule nouveau, financé par des acheteurs de secondaire. Les LP existants reçoivent une élection : <strong>sortir</strong> au prix de la transaction, ou <strong>rouler</strong> dans le nouveau véhicule.</p>
<p>Les motifs légitimes existent, et il faut les reconnaître pour ne pas tout traiter comme suspect : la durée du fonds expire alors que la thèse d'investissement n'est pas achevée ; l'actif a besoin de capital pour une acquisition que le fonds ne peut plus financer ; le marché des sorties est fermé et une vente forcée détruirait de la valeur. L'ILPA formule désormais cela comme une exigence : un véhicule de continuation doit être une <strong>solution délibérée, et non l'option de sortie par défaut</strong>.</p>
<p>Les motifs moins avouables existent aussi : produire du DPI avant la levée du fonds suivant, conserver l'actif vitrine, et faire cristalliser du carried interest sur une cession dont on fixe soi-même le prix.</p>

<h4>Les cinq points où le conflit se loge</h4>
<p><strong>Le prix.</strong> Il est négocié par celui qui détermine aussi la valorisation de référence. Une transaction conclue à la NAV valide commodément la marque — raisonnement circulaire. La question utile n'est donc pas l'écart au dernier mark mais : <em>combien d'acheteurs tiers ont-ils réellement soumis un prix, et sur quelle information ?</em></p>
<p><strong>La sélection de l'actif.</strong> Lecture en deux temps. Si le gérant déplace son meilleur actif, les LP sortants cèdent l'essentiel du potentiel restant. S'il déplace un actif en difficulté, les acheteurs héritent du problème. Dans les deux cas, le choix est un signal — et il est exploitable.</p>
<p><strong>Le carried interest.</strong> Le point le plus matériel, et le moins discuté en public. Si le gérant encaisse son carry sur l'opération, il réalise une rémunération de performance sur une vente à lui-même. L'ILPA, dans la version finale d'octobre, recommande qu'une <strong>part significative et substantielle du carry cristallisé soit roulée</strong> dans le nouveau véhicule — formulation plus souple que le projet mis en consultation, qui demandait la totalité. L'assouplissement est lui-même une information sur le rapport de forces.</p>
<p><strong>Les conditions du nouveau véhicule.</strong> Nouvelle base de frais, nouveau hurdle, parfois un carry en paliers, parfois un avantage tarifaire pour qui roule. L'ILPA maintient le principe de 2023 : les LP qui roulent doivent être <strong>économiquement pas plus mal traités</strong> que si l'opération n'avait pas eu lieu.</p>
<p><strong>L'option par défaut.</strong> Décisif, et purement comportemental : que devient le LP qui ne répond pas ? L'ILPA tranche — il doit être <strong>traité comme vendeur, et ne jamais être contraint de rouler</strong>. Un défaut réglé sur le roll transformerait le silence en engagement.</p>

<h4>Ce que la guidance d'octobre 2026 exige concrètement</h4>
<p>C'est la partie opérationnelle, et c'est celle qui te servira si tu dois instruire un dossier.</p>
<p>Le texte abandonne l'approche « se conformer ou expliquer » du projet au profit de bonnes pratiques fondées sur des principes. Il reste <strong>non contraignant</strong> — c'est de la doctrine d'association de LP, pas du droit — et son poids est celui d'une norme de marché : un gérant qui s'en écarte matériellement devra expliquer comment il a traité les préoccupations de ses LP. L'ILPA précise d'ailleurs qu'une opération ne suivant pas l'ensemble des pratiques n'est pas en soi le signe d'un processus défaillant.</p>
<p>Les éléments chiffrés, qui sont ceux qu'on vérifie en premier :</p>
<p><strong>Le délai d'examen</strong> : au moins <strong>20 jours ouvrés francs</strong> après réception du dossier d'élection final, davantage pour les opérations complexes. Un délai plus court est l'anomalie la plus facile à repérer dans un processus.</p>
<p><strong>Le préavis au comité consultatif</strong> : au moins <strong>10 jours ouvrés</strong> avant la réunion formelle de levée des conflits, sauf renonciation mutuelle.</p>
<p><strong>Le document d'information</strong> : le modèle de communication de l'ILPA, ou son équivalent, remis <em>avant</em> l'ouverture de la période d'élection, avec accès à une salle de données.</p>
<p>Et les éléments qualitatifs : engagement précoce des LP, communication complète des conflits, <strong>validation indépendante du prix</strong>, standardisation de l'information d'élection, transparence sur les frais, les coûts et l'économie de l'opération.</p>
<p>Sur la validation du prix, un rappel juridique utile. La SEC avait imposé, dans ses règles sur les conseillers de fonds privés adoptées en août 2023, l'obtention d'une opinion d'équité ou de valorisation pour toute opération secondaire menée par le gérant. La Cour d'appel du cinquième circuit a <strong>annulé ces règles dans leur intégralité le 5 juin 2024</strong>, pour excès de pouvoir réglementaire. L'obligation américaine n'existe donc plus ; la pratique a largement conservé l'opinion, mais par usage, pas par contrainte — et il faut garder en tête ce qu'une telle opinion est : un document commandé par la partie en conflit, qui conclut presque toujours que le prix se situe dans une fourchette acceptable.</p>

<h4>Les questions à poser, dans l'ordre</h4>
<p>Si tu dois instruire un dossier côté LP, voilà la séquence. Elle vaut mieux qu'une opinion.</p>
<p><strong>Un. Pourquoi cet actif, et pourquoi maintenant ?</strong> Si la réponse est « la durée du fonds expire », le gérant t'a dit que c'est une sortie par défaut, ce que la guidance exclut.</p>
<p><strong>Deux. Qui a fixé le prix, et contre quoi ?</strong> Combien de contreparties tierces sollicitées, combien ont remis une offre, et le processus a-t-il eu lieu avant ou après que le gérant a choisi de sponsoriser lui-même le véhicule.</p>
<p><strong>Trois. Que devient le carry du fonds d'origine ?</strong> Cristallisé et encaissé, cristallisé et roulé, ou reporté. C'est la question qui mesure l'alignement, et la réponse tient en une phrase.</p>
<p><strong>Quatre. Les conditions du roll sont-elles celles du statu quo ?</strong> Sinon, l'option « rouler » n'est pas la continuation de ton investissement, c'est un nouvel investissement présenté comme une continuation.</p>
<p><strong>Cinq. Quel est le traitement du silence ?</strong></p>
<p><strong>Six. Qu'advient-il du reste du fonds ?</strong> Un véhicule de continuation sur l'actif de qualité laisse aux LP sortants un portefeuille résiduel appauvri, et c'est rarement présenté ainsi.</p>

<h4>L'argument favorable, dans sa meilleure version</h4>
<p>Il faut le prendre au sérieux, sinon tu passeras pour un sceptique de principe en comité.</p>
<p>Le véhicule de continuation résout un vrai défaut de conception du fonds fermé : une durée contractuelle arbitraire, décidée dix ans plus tôt, impose de vendre à une date qui n'a aucune raison de coïncider avec le moment optimal de cession. Le véhicule décorrèle l'horizon de l'actif de l'horizon du fonds, et offre en outre de la liquidité à un LP qui en a besoin sans contraindre celui qui n'en veut pas. Le choix est réel, et un LP qui roule à conditions inchangées n'a rien perdu.</p>
<p>La réponse n'est pas de nier cela, mais de constater que <strong>tous ces bénéfices supposent un prix juste</strong>, et que le prix est fixé dans le seul segment du marché où l'acheteur et le vendeur ont le même conseil. C'est pourquoi l'intégralité du débat, et l'intégralité de la guidance, porte sur le processus plutôt que sur le principe. Le principe est défendable ; la vérification est tout.</p>
`,
question: "Un gérant te présente une continuation à la NAV, avec une opinion d'équité favorable, un délai d'élection de douze jours ouvrés et un carry cristallisé encaissé. Trois de ces quatre éléments s'écartent de la doctrine ILPA d'octobre 2026. Identifie-les, et dis lequel des trois tu soulèverais en premier en comité.",
plus: "ILPA, <em>Continuation Vehicles: Advancing Alignment Through Best Practices</em> (20 octobre 2026) — le texte de référence, à lire en entier · ILPA, <em>Continuation Funds: Considerations for Limited Partners and General Partners</em> (mai 2023), pour mesurer ce qui a bougé · SEC Private Fund Adviser Rules (août 2023), annulées par le cinquième circuit le 5 juin 2024 · ILPA, guidance sur les facilités adossées à la NAV (2024), l'autre fabrique de DPI"
},
{
id: "tk-mackie",
titre: "Y a-t-il des faits moraux",
sous: "Mackie contre Parfit : la question qui se cache derrière tous tes débats, et que personne ne pose",
note: "Suite des sujets philosophiques : la métaéthique, là où tes discussions finissent toujours par buter.",
src: "Ta demande du 4 décembre 2026",
min: 14,
corps: `
<p>C'est la lecture à faire avant les autres, parce qu'elle décide de ce que signifient toutes les autres. Quand tu discutes de l'avortement, de l'élevage ou de l'exigence d'une théorie morale, tu supposes qu'il y a quelque chose à avoir raison <em>sur</em>. Cette supposition est précisément ce qui est en jeu ici — et c'est la vraie question que tu posais, maladroitement, avec ton « effet ontologique ».</p>

<h4>La thèse de Mackie</h4>
<p>John Mackie ouvre <em>Ethics: Inventing Right and Wrong</em> (1977) par une phrase qu'il sait provocante : il n'y a pas de valeurs objectives. Sa position s'appelle la <strong>théorie de l'erreur</strong>, et il faut en voir la structure, qui est plus subtile qu'un relativisme de salon.</p>
<p>Mackie accorde deux choses à l'adversaire. D'abord que le discours moral <em>prétend</em> à l'objectivité : quand on dit que la torture est mauvaise, on ne rapporte pas un goût, on affirme un fait. Ensuite que cette prétention est intelligible. Son désaccord porte sur un troisième point : cette prétention est <strong>fausse</strong>. Les énoncés moraux ont un contenu, et ce contenu n'est satisfait par rien. Non pas « cela dépend », mais : tous faux.</p>
<p>Deux arguments le soutiennent.</p>
<p><strong>L'argument de la relativité.</strong> La variation des codes moraux à travers les sociétés s'explique mieux par la diversité des modes de vie que par un accès inégal à des vérités objectives. Mackie est honnête sur la portée : l'argument n'est pas décisif, puisqu'il existe aussi des désaccords scientifiques. C'est un argument par la meilleure explication, pas une démonstration.</p>
<p><strong>L'argument de l'étrangeté</strong>, qui est le vrai. Il a deux volets. Métaphysiquement, des valeurs objectives seraient des entités d'un type très singulier, différentes de tout le reste de l'univers, puisqu'elles devraient être à la fois des <em>faits</em> et <em>intrinsèquement prescriptives</em> — un état de choses qui contiendrait en lui-même l'exigence d'être poursuivi. Rien d'autre ne fonctionne ainsi. Épistémologiquement, il faudrait pour les connaître une faculté spéciale, distincte de la perception et du raisonnement, dont personne n'a jamais rendu compte.</p>
<p>Mackie ajoute une explication positive, et c'est ce qui rend sa position redoutable : nous <strong>objectivons</strong>. Nos réactions d'approbation et de dégoût, qui sont des faits psychologiques réels, sont projetées sur le monde et nous reviennent comme des propriétés des choses. La morale est une institution utile et une description fausse.</p>

<h4>La réponse de Parfit</h4>
<p>Derek Parfit consacre <em>On What Matters</em> (2011) à la position inverse, et sa manœuvre centrale est de refuser le terrain sur lequel Mackie l'attend.</p>
<p>Il existe des vérités normatives irréductibles, dit Parfit, mais elles n'ont <strong>aucune implication ontologique</strong>. Elles ne portent pas sur des entités causalement efficaces logées quelque part dans l'univers. Il appelle sa position un cognitivisme non métaphysique, et il l'éclaire par analogie : les vérités mathématiques et logiques sont objectives, contraignantes, et personne n'exige qu'on localise le nombre sept. L'argument de l'étrangeté suppose que des vérités objectives devraient être des <em>choses</em> ; elles ne le doivent pas.</p>
<p>Parfit soutient par ailleurs sa fameuse <strong>thèse de convergence</strong> : le conséquentialisme des règles, le contractualisme kantien et celui de Scanlon, correctement formulés, escaladent la même montagne par des faces différentes. L'enjeu est stratégique — si les grandes théories convergent, l'argument du désaccord perd sa force.</p>
<p>Il était par ailleurs très clair sur ce qui était en jeu pour lui : si Mackie a raison, alors rien n'importe. Parfit considérait cette conséquence comme un désastre, et le disait.</p>
<p><strong>L'objection à Parfit</strong>, et elle est sérieuse : il veut le beurre et l'argent du beurre. Des vérités suffisamment robustes pour obliger et suffisamment légères pour ne rien coûter en métaphysique — ses critiques lui reprochent de nommer un problème plutôt que de le résoudre. Dire qu'une vérité est objective sans rien dire de ce qui la rend vraie n'est pas une position, c'est un vœu.</p>

<h4>Les deux meilleurs arguments du débat</h4>
<p>Retiens ceux-là, ils sont au-dessus du reste et peu de gens les connaissent.</p>
<p><strong>Pour le réalisme : le compagnon d'infortune.</strong> Si l'argument de l'étrangeté élimine les faits moraux, il élimine aussi les faits <em>épistémiques</em> — le fait qu'une observation soit une raison de croire quelque chose. Une raison de croire est, elle aussi, un état de choses intrinsèquement normatif, et aussi étrange que n'importe quelle valeur. Terence Cuneo en a fait un argument complet dans <em>The Normative Web</em> (2007) : l'antiréaliste moral doit soit avaler le nihilisme épistémique, et alors il n'a plus de raison de croire sa propre thèse, soit expliquer l'asymétrie, et personne n'y est parvenu de façon convaincante. C'est l'objection la plus difficile à contourner.</p>
<p><strong>Contre le réalisme : le dilemme darwinien.</strong> Sharon Street, dans un article de 2006, construit la meilleure attaque contemporaine. Nos tendances évaluatives ont une explication évolutionnaire : nous jugeons mauvais ce qui a nui à la survie de nos ancêtres. Soit cette sélection a par chance épousé des vérités morales indépendantes — coïncidence énorme, que rien n'explique ; soit elle ne les a pas suivies, et nos jugements n'ont aucune autorité. Le réaliste doit soutenir la coïncidence. L'antiréaliste, lui, n'a aucun problème : il n'attendait rien d'autre.</p>

<h4>La carte, pour t'orienter</h4>
<p>Quatre familles, qu'il faut savoir distinguer sous peine de parler dans le vide.</p>
<p><strong>Le réalisme non naturaliste</strong> — Parfit, Scanlon : il y a des vérités morales, irréductibles aux faits naturels.</p>
<p><strong>Le réalisme naturaliste</strong> — Railton, Brink : les propriétés morales sont des propriétés naturelles, identifiables comme l'eau est H₂O. Problème connu sous le nom de la Terre jumelle morale : deux communautés pourraient utiliser « bon » pour désigner des propriétés naturelles différentes, et sembleraient alors ne pas se contredire, ce qui est manifestement faux.</p>
<p><strong>L'expressivisme</strong> — Ayer dans sa version brutale, puis le quasi-réalisme de Blackburn et l'expressivisme normatif de Gibbard : les énoncés moraux n'affirment rien, ils expriment des attitudes — et il s'agit ensuite d'expliquer pourquoi ils se comportent grammaticalement comme des affirmations.</p>
<p><strong>Le constructivisme</strong> — Korsgaard : la normativité ne vient ni du monde ni de nos goûts, mais de la structure réflexive de l'action. Un agent qui délibère s'impose à lui-même des contraintes dont il ne peut pas se passer sans cesser d'agir.</p>

<h4>Ce que cela change pour tes discussions</h4>
<p>Trois conséquences pratiques, et c'est pour elles que tu lis ce texte.</p>
<p><strong>Un.</strong> Beaucoup de débats moraux sont en réalité des désaccords métaéthiques déguisés. Quand ton interlocuteur dit « mais ce n'est que ton opinion », il ne conteste pas ton argument, il conteste qu'il puisse y avoir un argument. Repère-le et nomme-le : tant que la question n'est pas posée, l'échange tournera.</p>
<p><strong>Deux.</strong> L'antiréalisme est plus difficile à vivre qu'à soutenir. Mackie lui-même écrit la seconde moitié de son livre comme un traité de morale pratique, parce qu'une institution utile reste à construire même si elle ne décrit rien. Celui qui t'annonce qu'il n'y a pas de faits moraux continue d'être indigné, et son indignation est une donnée.</p>
<p><strong>Trois.</strong> Le point que tu cherchais avec « l'exigence d'une théorie fait-elle quelque chose à sa portée » se formule maintenant proprement. Si la morale est découverte, son exigence est sans pertinence — une vérité ne se négocie pas. Si elle est construite pour rendre la coopération possible entre des agents réels, alors l'impraticabilité est un défaut de fabrication. <strong>Ta question n'était pas ontologique, elle était métaéthique</strong>, et elle a une réponse conditionnelle : cela dépend de ce qu'on croit faire en faisant de la morale.</p>
`,
question: "Prends une conviction morale que tu tiens pour évidente. Demande-toi si tu crois qu'elle serait encore vraie dans un monde où personne ne l'aurait jamais pensée. Si oui, tu es réaliste et tu dois répondre à Street ; si non, tu es constructiviste et tu dois expliquer pourquoi elle t'oblige.",
plus: "J. L. Mackie, <em>Ethics: Inventing Right and Wrong</em> (1977), les deux premiers chapitres suffisent · Derek Parfit, <em>On What Matters</em> (2011), vol. II, partie VI · Sharon Street, « A Darwinian Dilemma for Realist Theories of Value » (2006) · Terence Cuneo, <em>The Normative Web</em> (2007) · Christine Korsgaard, <em>The Sources of Normativity</em> (1996)"
},

{
id: "tk-paul",
titre: "Ce qu'on ne peut pas savoir avant",
sous: "L. A. Paul : pourquoi les grandes décisions de la vie échappent au calcul, et ce qu'il faut faire à la place",
note: "Suite des sujets philosophiques : l'expérience transformatrice, et la limite du raisonnement par espérance de valeur.",
src: "Ta demande du 4 décembre 2026",
min: 13,
corps: `
<p>La thèse de L. A. Paul, dans <em>Transformative Experience</em> (2014), est qu'une classe entière de décisions — avoir un enfant, se convertir, émigrer, changer de métier — <strong>ne peut pas être prise rationnellement par la méthode standard</strong>, et cela pour une raison structurelle, non par manque d'information. C'est l'un des rares résultats récents de philosophie qui attaque directement la théorie de la décision sur son terrain.</p>

<h4>Le problème</h4>
<p>La méthode standard est connue : liste les issues possibles, attribue à chacune une valeur subjective, pondère par sa probabilité, maximise l'espérance. Elle suppose deux choses qu'on ne remarque pas parce qu'elles sont presque toujours satisfaites : que tu puisses <em>évaluer</em> les issues, et que le <em>même</em> évaluateur soit encore là après le choix.</p>
<p>Certaines expériences cassent les deux. Paul les appelle transformatrices, et distingue soigneusement deux sens.</p>
<p><strong>Épistémiquement transformatrice</strong> : l'expérience apporte une connaissance qu'il était impossible d'obtenir autrement que par elle. Goûter le durian, voir une couleur, devenir parent. Aucune quantité de témoignages ne te donne l'effet que ça fait.</p>
<p><strong>Personnellement transformatrice</strong> : l'expérience modifie tes préférences, tes valeurs, ce qui compte pour toi. Après, tu ne juges plus avec les critères d'avant.</p>
<p>Quand les deux se cumulent, le calcul devient impossible non par difficulté mais par défaut de données. Tu ne peux pas attribuer de valeur aux issues, puisque la valeur n'est accessible que par l'expérience. Et tu ne sais pas <em>pour qui</em> tu décides, puisque celui qui vivra l'issue aura d'autres préférences que celui qui choisit. <strong>Le problème n'est pas probabiliste, il est axiologique.</strong> C'est pourquoi ni plus d'information ni une meilleure estimation n'y changent rien.</p>

<h4>Le vampire</h4>
<p>Son expérience de pensée, et elle est bien construite.</p>
<p>On te propose, une nuit seulement, de devenir vampire. Tous ceux qui ont accepté en sont enchantés et ne reviendraient pas en arrière. Tu ne peux pas savoir ce que c'est avant de l'être, et tu sais que l'opération changera ce que tu valorises, de sorte que tu approuveras ensuite ton choix quel qu'il ait été.</p>
<p>Le dispositif isole exactement la variable. Le témoignage unanime des anciens est sans valeur, parce qu'ils ont les préférences de vampires. Ton jugement actuel est sans valeur pour la vie d'après, parce qu'il a les préférences d'un humain. Et l'approbation future est garantie dans les deux sens : si tu refuses, tu seras un humain content d'être humain. Il n'y a aucun point de vue neutre depuis lequel comparer.</p>
<p>Paul note que le cas n'est pas exotique : décider d'avoir un enfant a exactement cette forme, et c'est pourtant la décision que le plus grand nombre de personnes prennent.</p>

<h4>Sa solution</h4>
<p>Elle est élégante, et il faut comprendre qu'elle ne sauve pas le calcul mais change l'objet du choix.</p>
<p>Puisque tu ne peux pas choisir entre deux issues dont tu ignores la valeur, choisis sur un critère auquel tu as accès : <strong>veux-tu découvrir ce que c'est ?</strong> Paul appelle cela choisir pour la révélation. Le désir de savoir ce que serait cette vie, ou au contraire le désir de rester dans celle que tu connais, est une préférence du second ordre, et celle-là t'est disponible maintenant.</p>
<p>La reformulation a deux vertus. Elle rend le choix rationnel, parce qu'elle porte sur quelque chose d'évaluable. Et elle rend la décision <em>honnête</em> : elle interdit de prétendre qu'on a estimé des issues qu'on ne pouvait pas estimer, ce qui est pourtant la forme que prennent presque tous les discours sur ces décisions.</p>

<h4>Les objections</h4>
<p>Elles sont bonnes, prends-les au sérieux.</p>
<p><strong>Le témoignage suffit</strong> — Dougherty, Horowitz et Sliwa : tu n'as pas besoin de connaître l'effet que ça fait pour estimer une valeur. On décide tous les jours de choses qu'on n'a pas vécues, en s'appuyant sur des rapports et sur une connaissance structurelle. Un médecin estime la valeur d'une intervention sans l'avoir subie.</p>
<p><strong>On peut borner les issues</strong> — Richard Pettigrew : même sans connaître la valeur exacte, on peut souvent établir des bornes suffisantes pour décider. L'incertitude radicale est plus rare que Paul ne le prétend.</p>
<p><strong>Ce n'est pas le bon problème</strong> — Ruth Chang, sur les choix difficiles : la vraie difficulté n'est pas l'ignorance mais l'<em>incommensurabilité</em>. Deux options peuvent être « à parité », sans que l'une soit meilleure, pire ou égale. Dans ce cas, la réponse rationnelle n'est pas un calcul mais un engagement par lequel on se définit : on ne découvre pas la réponse, on devient quelqu'un qui a choisi cela. Sa position est, à mon avis, le meilleur complément à celle de Paul — Paul explique l'absence de données, Chang explique l'absence de commune mesure.</p>
<p>Il y a enfin une difficulté que Paul hérite de Parfit : si celui qui vivra l'issue a d'autres valeurs que celui qui choisit, de quel droit le second décide-t-il pour le premier ? C'est le problème de l'identité personnelle, et il n'a pas de solution propre.</p>

<h4>Pourquoi cela te concerne directement</h4>
<p>Deux usages, l'un théorique, l'autre immédiat.</p>
<p>Le théorique : tu vas passer dix ans à construire des modèles qui reposent sur l'espérance de valeur. Paul identifie une classe de décisions où la méthode ne s'applique pas — non parce que les probabilités sont mal connues, mais parce que les <em>valeurs</em> ne sont pas accessibles à celui qui décide. Savoir reconnaître ces cas est une compétence rare, et elle vaut mieux qu'un modèle de plus.</p>
<p>L'immédiat : choisir un métier, une ville, une spécialisation a cette structure. Personne ne sait ce qu'est le travail d'investisseur avant de l'avoir fait, et l'avoir fait change les critères par lesquels on juge si l'on aime cela. Les témoignages que tu recueilles viennent de gens déjà transformés par l'expérience dont ils te parlent. Ce n'est pas une raison de ne rien demander ; c'est une raison de savoir ce que tu obtiens — des rapports de vampires.</p>
<p>La conséquence pratique est contre-intuitive mais assez libératrice : sur ces décisions, cesse de chercher la réponse qui maximise une valeur que tu ne peux pas connaître, et demande-toi laquelle des deux vies tu veux <strong>découvrir</strong>. La question est répondable, et c'est la seule qui le soit.</p>
`,
question: "Prends la décision de carrière la plus lourde qui t'attende. Écris les raisons que tu te donnes, puis demande-toi lesquelles supposent de savoir quel effet ça fait. Ce qui reste est la base réelle de ton choix — et elle est généralement plus courte, et plus honnête, que la liste de départ.",
plus: "L. A. Paul, <em>Transformative Experience</em> (2014), et « What You Can't Expect When You're Expecting » pour la version courte · Ruth Chang, « Hard Choices » (2017), sur la parité · Edna Ullmann-Margalit, « Big Decisions », sur le changement de soi comme objet du choix · Derek Parfit, <em>Reasons and Persons</em> (1984), partie III, pour le problème de l'identité en arrière-plan"
},

{
id: "tk-pari",
titre: "Le pari, correctement réfuté",
sous: "Pascal : ce que l'argument dit vraiment, et pourquoi ce sont les mathématiques qui le tuent",
note: "Suite des sujets philosophiques : le pari de Pascal et ses vraies réfutations.",
src: "Ta demande du 4 décembre 2026",
min: 13,
corps: `
<p>Deux choses à savoir avant de discuter du pari. La première : les objections courantes sont celles que Pascal a lui-même anticipées, et les sortir te fait perdre l'échange. La seconde : la réfutation qui fonctionne est technique, et elle vient de la théorie de la décision, non de la théologie.</p>

<h4>Ce que l'argument est réellement</h4>
<p>Le fragment des <em>Pensées</em> connu sous le nom d'« Infini rien » est, historiquement, l'un des premiers raisonnements d'espérance de valeur jamais écrits — Pascal est par ailleurs l'un des fondateurs du calcul des probabilités, et le texte s'en ressent.</p>
<p>Sa structure, en trois temps. <strong>Un</strong> : la raison ne peut pas trancher l'existence de Dieu, ce qui est accordé à l'interlocuteur — un libertin cultivé qui tient déjà la question pour indécidable. <strong>Deux</strong> : l'abstention n'existe pas, « il faut parier », parce que vivre est déjà engager sa vie dans un sens ou dans l'autre. <strong>Trois</strong> : si la probabilité est non nulle et le gain infini, l'espérance de l'option croyante est infinie, et domine toute mise finie.</p>
<p>Ce n'est donc pas une preuve de l'existence de Dieu, et le lui reprocher est hors sujet. C'est un argument sur ce qu'il est rationnel de <em>faire</em> en situation d'indécidabilité.</p>

<h4>Les deux objections à ne pas faire</h4>
<p><strong>« On ne choisit pas de croire. »</strong> Pascal le dit avant toi, et explicitement. Sa conclusion ne porte pas sur l'assentiment mais sur la pratique : prends les habitudes, les gestes, l'entourage et les rites qui disposent à la foi — c'est le sens de son fameux « abêtissez-vous », qui n'est pas une insulte au lecteur mais une méthode. L'objection vise une thèse qu'il ne soutient pas.</p>
<p><strong>« Dieu punirait une foi intéressée. »</strong> Elle est recevable, mais remarque ce qu'elle fait : elle accepte entièrement le cadre décisionnel et se contente de modifier la matrice des gains. Tu ne réfutes rien, tu renseignes une case autrement. Pascal pourrait répondre qu'une pratique commencée par calcul finit par devenir sincère, ce qui est une thèse psychologique discutable mais pas absurde.</p>

<h4>Les réfutations qui tiennent</h4>
<p><strong>Les dieux multiples.</strong> Diderot l'a formulée en une ligne : un imam peut raisonner exactement de même. Si plusieurs hypothèses religieuses incompatibles promettent chacune un gain infini, l'espérance de chacune est infinie, et le critère ne discrimine plus. Pire : on peut inventer à volonté des hypothèses à gain infini, y compris une divinité qui damnerait les parieurs. L'argument, s'il est valide, prouve trop.</p>
<p><strong>L'infini casse l'arithmétique</strong>, et c'est la réfutation décisive. Alan Hájek l'a établie proprement en 2003 : si le gain est infini, alors <em>toute</em> stratégie qui laisse une probabilité non nulle au salut a une espérance infinie. Y compris une stratégie mixte : décider de se convertir avec une probabilité d'un millième, par exemple en lançant un dé. Son espérance est un millième de l'infini, c'est-à-dire l'infini. Elle est donc aussi recommandable que la dévotion entière.</p>
<p>Le résultat est fatal, parce qu'il ne conteste pas la validité du raisonnement : il l'<strong>applique</strong>, et obtient que le raisonnement ne distingue plus la piété d'une loterie. Un critère qui classe tout au même rang ne guide rien.</p>
<p><strong>La probabilité elle-même.</strong> Pascal a besoin d'un <em>P</em>(Dieu) strictement positif. L'athée qui attribue zéro n'est pas atteint, et Pascal n'a pas d'argument pour l'en empêcher. Plus profondément, l'espace des hypothèses n'est pas défini : sur une infinité d'hypothèses religieuses concevables, il n'existe pas de façon privilégiée de répartir la probabilité.</p>
<p><strong>L'objection morale.</strong> William James, puis une longue tradition : fonder un engagement religieux sur l'intérêt est corrupteur, et c'est aussi un argument kantien — une action faite pour la récompense n'a aucune valeur morale. James propose d'ailleurs autre chose dans <em>The Will to Believe</em> (1896) : non un calcul, mais un droit à croire sans preuve lorsque la question est forcée, vivante et importante, et que l'évidence reste insuffisante. Position plus défendable, et souvent confondue avec celle de Pascal.</p>

<h4>Ce que le pari apprend au-delà de la théologie</h4>
<p>C'est la partie qui te servira le plus, et elle n'a rien de religieux.</p>
<p>Le pari est le premier cas documenté d'un raisonnement qui déraille parce qu'on a introduit une <strong>valeur non bornée</strong> dans une espérance mathématique. Les mêmes pathologies reviennent partout où cela se produit.</p>
<p>Le paradoxe de Saint-Pétersbourg : un jeu dont l'espérance de gain est infinie, et auquel personne de sensé ne mise une grosse somme. La structure est identique, et sa résolution — par l'utilité marginale décroissante chez Bernoulli, ou par le refus des utilités non bornées — indique la bonne leçon : <strong>une espérance infinie n'est pas un argument, c'est le signe que le modèle est mal posé.</strong></p>
<p>Et le même problème te poursuivra professionnellement. Tout raisonnement de type « le risque est faible mais la perte serait totale, donc il faut payer n'importe quoi pour l'éviter » a la forme du pari, et hérite de ses défauts : il justifie des dépenses illimitées, il ne permet plus de hiérarchiser des risques également catastrophiques, et il est manipulable par celui qui choisit quelle catastrophe mettre dans la matrice. Le remède est le même que pour Pascal : borner les valeurs, ou cesser de raisonner par espérance. Dans la discussion sur les risques extrêmes — le climat, les pandémies, l'intelligence artificielle — c'est exactement la question qui divise les auteurs sérieux.</p>
<p>Un dernier mot sur Pascal, parce qu'il mérite mieux que l'usage qu'on fait de lui. Le pari occupe quelques pages d'un livre qui soutient tout autre chose : que la foi n'est pas affaire de raison, que « le cœur a ses raisons », et que l'homme sans Dieu est dans une condition dont il se distrait plutôt qu'il ne la pense. L'argument du pari est un dispositif destiné à un interlocuteur précis, pas le centre de sa pensée — et le réduire à cela, c'est faire à Pascal ce que les manuels font à Descartes avec le cogito.</p>
`,
question: "Reprends un raisonnement que tu as déjà entendu sous la forme « la probabilité est faible mais l'enjeu est infini, donc il faut agir ». Applique-lui la réfutation de Hájek : existe-t-il une stratégie minimale, presque sans coût, qui obtient la même espérance ? Si oui, l'argument ne recommandait pas ce qu'il prétendait recommander.",
plus: "Pascal, <em>Pensées</em>, fragment « Infini rien » (Lafuma 418) — trois pages, à lire dans le texte · Alan Hájek, « Waging War on Pascal's Wager », <em>Philosophical Review</em> (2003) · William James, <em>The Will to Believe</em> (1896) · Ian Hacking, <em>The Emergence of Probability</em> (1975), sur Pascal comme fondateur de la théorie de la décision"
},
{
id: "tk-nonidentite",
titre: "Personne n'a été lésé",
sous: "Le problème de la non-identité : l'argument qui démolit la morale fondée sur les personnes, et qu'aucune théorie n'a résolu",
note: "Suite des sujets philosophiques : le problème de la non-identité de Parfit.",
src: "Ta demande du 4 décembre 2026",
min: 14,
corps: `
<p>Voici un problème qui a la particularité d'être <strong>officiellement non résolu</strong> : non pas débattu, mais démontré insoluble sous certaines conditions. Parfit l'a formulé en 1984 dans <em>Reasons and Persons</em>, a passé le reste de sa vie à chercher la théorie qui s'en sortirait, l'a appelée Théorie X faute de pouvoir l'écrire, et ne l'a jamais trouvée.</p>

<h4>Le problème</h4>
<p>La morale ordinaire repose sur un principe qu'on appelle <strong>affectant-les-personnes</strong> : un acte est mauvais parce qu'il rend quelqu'un plus mal. Le principe paraît inattaquable. Il échoue dès que l'identité des personnes concernées dépend de l'acte lui-même.</p>
<p>Le cas de Parfit. Une adolescente de quatorze ans décide d'avoir un enfant. Elle sait qu'elle lui donnera un mauvais départ ; en attendant dix ans, elle aurait élevé un enfant dans de bien meilleures conditions. Nous jugeons spontanément qu'elle a mal agi.</p>
<p>Mais examinons qui est lésé. L'enfant qu'elle a eu ? Il a une vie qui vaut la peine d'être vécue — pas excellente, mais préférable à l'inexistence. Et surtout : si elle avait attendu, <em>ce n'est pas lui</em> qui serait né, c'est un autre enfant, issu d'un autre gamète à une autre date. Le choix d'attendre ne l'aurait pas amélioré, il l'aurait supprimé. Il ne peut donc pas se plaindre : l'alternative qui l'aurait prétendument protégé est celle où il n'existe pas.</p>
<p><strong>Personne n'a été rendu plus mal que ce qu'il aurait été.</strong> Et pourtant le jugement moral subsiste intact. C'est tout le problème.</p>

<h4>Pourquoi ce n'est pas un casse-tête de séminaire</h4>
<p>Parce que la structure se retrouve dans trois des plus grandes questions politiques contemporaines.</p>
<p><strong>Le climat et les ressources.</strong> Parfit construit le cas de l'épuisement : une politique qui consomme les ressources produit un niveau de vie élevé aujourd'hui et bas dans deux siècles ; une politique de conservation fait l'inverse. Mais les personnes qui vivront dans deux siècles ne sont pas les mêmes dans les deux scénarios — les naissances dépendent des migrations, des revenus, des rencontres, et il suffit d'un écart infime pour que tous les individus soient différents. Les gens qui nous reprocheraient l'épuisement n'existeraient pas si nous avions conservé. Ils ne peuvent pas être les victimes d'une politique qui est la condition de leur existence.</p>
<p>Conséquence qu'il faut oser lire : si tu tiens au principe affectant-les-personnes, <strong>tu ne peux pas condamner moralement une politique climatique destructrice</strong> au nom des générations futures. Elle ne lèse personne.</p>
<p><strong>La sélection génétique et le conseil génétique.</strong> Choisir un embryon plutôt qu'un autre ne lèse pas celui qui naît. Les arguments contre la sélection doivent donc être impersonnels, et ils le sont rarement.</p>
<p><strong>L'élevage.</strong> Et c'est le lien avec ta lecture sur la souffrance animale, que peu de gens font. Le meilleur argument en faveur de l'élevage est un argument de non-identité : ces animaux n'existeraient pas sans l'élevage, leur vie — même médiocre — vaut mieux que l'inexistence, donc l'élevage leur bénéficie. Henry Salt l'avait baptisé en 1914 la logique du garde-manger, et le réfutait ainsi : il suppose qu'un être inexistant peut être avantagé par sa venue à l'existence, ce qui n'est pas une relation intelligible. Mais remarque le piège : la même réfutation, appliquée symétriquement, invalide aussi l'argument selon lequel nous devrions éviter de faire naître des animaux dans de mauvaises conditions.</p>

<h4>La sortie, et son prix</h4>
<p>La seule issue cohérente est d'abandonner le principe affectant-les-personnes pour une morale <strong>impersonnelle</strong> : ce qui compte est la qualité des vies qui existeront, non l'identité de ceux qui les vivront. L'épuisement est alors condamnable parce qu'il produit un monde moins bon, peu importe qui l'habite.</p>
<p>Le prix est immédiat, et c'est le second grand résultat de Parfit : la <strong>conclusion répugnante</strong>.</p>
<p>Si ce qui compte est la quantité totale de bien-être, alors pour toute population de dix milliards de personnes ayant une vie excellente, il existe une population plus nombreuse dont chaque vie vaut tout juste la peine d'être vécue et dont le total est supérieur. Cette seconde population serait donc meilleure. En répétant l'opération, on aboutit à un monde surpeuplé de vies à peine supportables, qu'il faudrait préférer à un monde de vies accomplies.</p>
<p>Parfit a trouvé cela répugnant — le mot est de lui — et a cherché trente ans une axiologie qui éviterait à la fois la non-identité et la conclusion répugnante.</p>

<h4>Le résultat qui clôt la question</h4>
<p>Il n'a pas échoué par maladresse. <strong>Gustaf Arrhenius a démontré une série de théorèmes d'impossibilité</strong> : il n'existe aucune axiologie des populations qui satisfasse simultanément un petit ensemble de conditions toutes très plausibles — éviter la conclusion répugnante, éviter la conclusion sadique, respecter la dominance, l'anonymat, et quelques autres.</p>
<p>Ce n'est pas un aveu d'ignorance, c'est une preuve. Toute théorie que tu adopteras violera l'une de ces conditions ; la question n'est donc pas « quelle est la bonne théorie » mais <strong>« quelle intuition acceptes-tu de sacrifier »</strong>. Et cela change la nature du débat : celui qui t'oppose un cas répugnant ne réfute pas ta position, il te montre laquelle de tes intuitions tu as sacrifiée. Tu peux lui demander la sienne.</p>

<h4>Les positions tenables</h4>
<p>Quatre, et aucune n'est confortable.</p>
<p><strong>Avaler la conclusion répugnante</strong> — c'est la position de Torbjörn Tännsjö : notre répugnance vient d'une mauvaise représentation de ce qu'est une vie « à peine digne d'être vécue », qui est tout de même une vie bonne.</p>
<p><strong>Passer à la moyenne</strong> plutôt qu'au total : on évite la répugnante et on tombe sur la conclusion sadique — ajouter quelques vies atroces peut améliorer la moyenne si elle était très basse. Pire encore.</p>
<p><strong>Les vues critiques</strong> : seules comptent les vies au-dessus d'un seuil. Le seuil est arbitraire, et c'est là que se logent toutes les objections.</p>
<p><strong>L'antinatalisme</strong> — David Benatar, <em>Better Never to Have Been</em> (2006) : il y a une asymétrie entre l'absence de plaisir, qui n'est pas mauvaise pour un inexistant, et l'absence de souffrance, qui est bonne. Il en conclut que venir à l'existence est toujours un dommage. Position minoritaire, construite avec soin, et dont la réfutation n'est pas aussi facile qu'on le croit.</p>

<h4>Ce qu'il faut en retenir</h4>
<p>Trois choses, et la troisième est celle qui te servira en discussion.</p>
<p><strong>Un.</strong> « Qui est lésé ? » est une question qui paraît neutre et qui est en réalité l'adoption d'une position métaéthique contestée. Quand on te la pose, tu peux refuser le cadre.</p>
<p><strong>Deux.</strong> Les arguments en faveur du statu quo tirent très souvent leur force de la non-identité sans le dire. L'élevage, le travail dans des conditions dégradées, l'exploitation des ressources : à chaque fois, « ils n'existeraient pas sans cela » fait silencieusement le travail. Nomme-le, et l'argument doit se défendre explicitement.</p>
<p><strong>Trois.</strong> C'est l'un des rares domaines de la philosophie où l'on dispose d'une démonstration d'impossibilité. Cela devrait modifier ton attitude : non pas renoncer à juger, mais cesser de croire qu'une théorie cohérente et complète nous attend quelque part. Dans un domaine où le résultat est prouvé, l'honnêteté consiste à dire quelle intuition on abandonne — et à exiger de l'adversaire la même déclaration.</p>
`,
question: "Décide si tu condamnes une politique qui enrichit le présent au prix d'un appauvrissement dans deux siècles. Puis dis au nom de qui. Si tu ne trouves personne, tu viens de choisir une morale impersonnelle, et tu dois assumer la conclusion répugnante — ou nommer l'intuition que tu sacrifies pour y échapper.",
plus: "Derek Parfit, <em>Reasons and Persons</em> (1984), partie IV, chapitres 16 à 19 · Gustaf Arrhenius, <em>Population Ethics: The Challenge of Future Generations</em> — les théorèmes d'impossibilité · David Benatar, <em>Better Never to Have Been</em> (2006) · l'entrée « The Repugnant Conclusion » de la Stanford Encyclopedia, pour la carte du débat"
},

{
id: "tk-desaccord",
titre: "Combien vaut l'avis de l'autre",
sous: "Le désaccord entre pairs : ce que dit le théorème d'Aumann, et pourquoi les comités convergent mal",
note: "Suite des sujets philosophiques : le désaccord entre pairs épistémiques, Aumann, Elga, Christensen.",
src: "Ta demande du 4 décembre 2026",
min: 14,
corps: `
<p>Un résultat de 1976 affirme que <strong>deux agents rationnels et honnêtes ne peuvent pas rester en désaccord</strong>. Nous le restons tous, en permanence. L'écart entre le théorème et l'expérience est l'un des problèmes les plus utiles de l'épistémologie contemporaine, et il a une application directe en comité d'investissement.</p>

<h4>Le théorème d'Aumann</h4>
<p>Robert Aumann, dans un article de deux pages, « Agreeing to Disagree », démontre ceci : si deux agents bayésiens partent des mêmes probabilités <em>a priori</em>, et si chacun connaît la probabilité <em>a posteriori</em> de l'autre, et sait que l'autre connaît la sienne, et ainsi de suite, alors leurs probabilités a posteriori sont identiques. Le désaccord entre bayésiens en connaissance commune est impossible.</p>
<p>L'intuition est simple et elle vaut mieux que le formalisme. Si j'apprends que tu évalues la probabilité à 70 % quand je l'évalue à 30 %, ton chiffre est une <strong>information sur les données que tu détiens</strong>. Un agent rationnel l'intègre, révise, et m'annonce son nouveau chiffre, que je réintègre à mon tour. Geanakoplos et Polemarchakis ont montré que ce va-et-vient converge. Persister dans son chiffre revient à traiter l'opinion de l'autre comme du bruit, ce qui n'est rationnel que si l'on tient l'autre pour incompétent — auquel cas ce n'est pas un pair.</p>
<p>Les hypothèses sont fortes, et c'est par elles qu'on s'échappe : les a priori communs, et la connaissance commune. Mais remarque que l'échappatoire est coûteuse. Dire « nos a priori diffèrent » revient à dire que notre désaccord est antérieur à toute donnée, donc qu'aucune donnée ne le résoudra. C'est une reddition déguisée en explication.</p>

<h4>Le débat philosophique</h4>
<p>Deux camps, formés dans les années 2000, et il faut connaître les deux.</p>
<p><strong>Le conciliationnisme</strong>, ou vue du poids égal — Adam Elga, David Christensen. Apprendre qu'un pair épistémique, également informé et également compétent, est arrivé à la conclusion inverse est une raison de réduire ta confiance et de te déplacer vers lui.</p>
<p>Le cas de Christensen est l'intuition la plus nette du débat. Vous partagez une addition au restaurant, vous calculez mentalement chacun votre part, tu obtiens 43 euros et ton ami 45. Vous êtes tous deux bons en calcul mental et également sobres. Que faire ? Manifestement : devenir incertain. Ton calcul te paraît évident, mais le sien lui paraît tout aussi évident, et tu n'as aucune raison de privilégier le tien — sauf le fait qu'il est le tien, ce qui n'est pas une raison.</p>
<p><strong>Les vues fermes</strong> — Thomas Kelly. Les données que tu possèdes sont des données ; le simple fait qu'un autre en juge autrement ne les dilue pas. Si tu as effectivement bien raisonné, pourquoi la mauvaise inférence d'autrui devrait-elle t'affaiblir ? Kelly aboutit à une vue de l'évidence totale : le désaccord est une donnée de plus, de second ordre, qu'il faut intégrer sans lui accorder un poids automatique.</p>

<h4>Les trois difficultés du conciliationnisme</h4>
<p>Prends-les au sérieux, parce que la position est séduisante et qu'elle a de vrais défauts.</p>
<p><strong>Elle s'autodétruit.</strong> Les épistémologues sont en désaccord sur le conciliationnisme. Par conciliationnisme, il faut donc réduire sa confiance dans le conciliationnisme, donc moins se concilier, donc... Elga a répondu qu'une théorie de ce type doit faire exception pour elle-même, ce qui est cohérent mais inélégant.</p>
<p><strong>Elle produit l'apathie</strong> — Elga emploie lui-même le mot d'absence d'épine dorsale. Sur l'avortement, la religion, la politique, il existe des pairs informés et compétents de chaque côté. Le conciliationnisme conséquent impose donc la suspension du jugement sur la quasi-totalité des questions qui importent. Certains l'acceptent ; la plupart constatent que personne ne vit ainsi.</p>
<p><strong>Elle est manipulable.</strong> Si le désaccord affaiblit mécaniquement, il suffit de fabriquer du désaccord. C'est la stratégie documentée des industries du tabac et des hydrocarbures : non pas réfuter, mais produire des voix dissidentes afin de déclencher chez l'auditeur la révision à la baisse. Un critère épistémique exploitable à si bas coût a un problème.</p>
<p>Et la difficulté de fond, qui frappe les deux camps : <strong>comment identifie-t-on un pair ?</strong> Juger quelqu'un également compétent exige d'évaluer son raisonnement, donc d'utiliser le raisonnement même qui est en litige. Celui qui n'est pas d'accord avec moi me paraît toujours, de ce fait, un peu moins fiable — et il est très difficile de montrer que cette impression est injustifiée.</p>

<h4>L'application qui t'intéresse</h4>
<p>Voilà la raison pour laquelle ce texte existe, et le point à retenir si tu ne retiens rien d'autre.</p>
<p>En comité, la question n'est jamais « qui a raison ». C'est : <strong>de combien dois-je bouger en apprenant l'avis de l'autre ?</strong> Et la réponse dépend d'une seule variable, qui n'est ni l'ancienneté ni l'assurance : <strong>l'indépendance des informations</strong>.</p>
<p>Le théorème du jury de Condorcet le dit depuis 1785, et sa condition est toujours oubliée : la probabilité qu'une majorité ait raison croît avec le nombre de votants <em>à condition que les jugements soient indépendants</em>. Cinq personnes qui ont lu la même note d'analyste ne constituent pas cinq jugements, mais un seul, répété cinq fois. L'accord d'un comité dont les membres partagent leurs sources n'est presque pas une information.</p>
<p>D'où une règle opérationnelle, et elle est contre-intuitive : <strong>recueille les avis avant la discussion, pas après.</strong> Une fois la réunion commencée, les opinions se contaminent et perdent leur valeur probante. Les travaux sur les cascades informationnelles — Bikhchandani, Hirshleifer et Welch, 1992 — montrent qu'une séquence d'agents parfaitement rationnels peut converger vers la mauvaise conclusion, chacun rationnellement, parce que chacun observe les décisions des précédents plutôt que leurs données. Le premier avis exprimé pèse alors anormalement lourd, et le groupe se verrouille sans qu'aucun participant ait été irrationnel.</p>
<p>Trois conséquences pratiques.</p>
<p><strong>Un.</strong> Demande la donnée, pas la conclusion. « Pourquoi penses-tu cela » a une valeur probante ; « es-tu d'accord » n'en a presque aucune.</p>
<p><strong>Deux.</strong> Pondère par l'indépendance, non par le nombre. Un avis contraire fondé sur une source que personne d'autre n'a vue vaut plus que trois avis concordants issus du même document.</p>
<p><strong>Trois.</strong> Méfie-toi de l'unanimité rapide, et du désaccord fabriqué. Les deux signalent la même chose : que la structure d'information n'est pas celle qu'on croit.</p>
<p>Le mérite philosophique du théorème d'Aumann n'est finalement pas de décrire ce qui arrive, c'est de dire ce qui <em>devrait</em> arriver, et donc de forcer la question : puisque nous restons en désaccord, laquelle de ses hypothèses tombe dans mon cas ? Les a priori ? La connaissance commune ? Ou l'honnêteté ? Les trois réponses sont instructives, et la troisième est celle qu'on ne dit pas à voix haute.</p>
`,
question: "Reprends un désaccord professionnel récent où tu n'as pas bougé. Demande-toi si tu as retenu la donnée de l'autre ou seulement sa conclusion. Si tu n'arrives pas à reconstituer son raisonnement, tu ne l'as pas traité comme un pair — et ta fermeté n'a pas la justification que tu lui prêtais.",
plus: "Robert Aumann, « Agreeing to Disagree », <em>Annals of Statistics</em> (1976) — deux pages · David Christensen, « Epistemology of Disagreement: The Good News » (2007) · Adam Elga, « Reflection and Disagreement », <em>Noûs</em> (2007) · Thomas Kelly, « Peer Disagreement and Higher-Order Evidence » (2010) · Bikhchandani, Hirshleifer &amp; Welch, « A Theory of Fads, Fashion, Custom and Cultural Change as Informational Cascades » (1992)"
},

{
id: "tk-universalisme",
titre: "Que tous soient sauvés",
sous: "L'enfer éternel contre l'universalisme : le triangle inconsistant, et pourquoi ta porte verrouillée de l'intérieur ne suffit pas",
note: "Suite des sujets philosophiques : l'universalisme contre l'enfer éternel, en prolongement de la lecture sur l'enfer verrouillé de l'intérieur.",
src: "Ta demande du 4 décembre 2026",
min: 14,
corps: `
<p>Ta lecture sur l'enfer verrouillé de l'intérieur défend la position majoritaire chez les philosophes de la religion contemporains. Celle-ci présente l'attaque, qui est plus forte qu'on ne le croit — et commence par un fait historique qui déplace le débat : <strong>l'universalisme n'est pas une invention libérale moderne, il a une ascendance patristique en bonne et due forme.</strong></p>

<h4>Le triangle inconsistant</h4>
<p>Thomas Talbott, dans <em>The Inescapable Love of God</em> (1999), donne au problème sa forme la plus nette. Trois propositions, chacune soutenue par une tradition chrétienne majeure, et dont deux quelconques impliquent la négation de la troisième.</p>
<p><strong>Un.</strong> Dieu veut sincèrement le salut de tous.<br>
<strong>Deux.</strong> Dieu accomplit ce qu'il veut.<br>
<strong>Trois.</strong> Certains ne sont jamais sauvés.</p>
<p>La répartition est éclairante. Le <strong>calvinisme</strong> nie la première : Dieu ne veut pas sauver tous, il élit. L'<strong>arminianisme</strong> et la position du libre arbitre nient la seconde : Dieu veut sauver tous et se heurte à des volontés libres qui refusent. L'<strong>universalisme</strong> nie la troisième.</p>
<p>Chaque branche paie. Le calvinisme conserve la toute-puissance au prix d'un Dieu qui crée des êtres destinés à la damnation. La position du libre arbitre — la tienne — conserve la bonté divine au prix d'un Dieu durablement vaincu par ses créatures. L'universalisme conserve les deux au prix de la liberté de refuser définitivement.</p>
<p>La vertu de cette présentation : elle interdit de se croire du côté du bon sens. Il n'y a pas de position sans coût, seulement trois factures différentes.</p>

<h4>L'argument de Hart, et il est redoutable</h4>
<p>David Bentley Hart, dans <em>That All Shall Be Saved</em> (2019), ne conteste pas que l'enfer soit choisi. Il conteste qu'un tel choix soit <strong>intelligible</strong>.</p>
<p>Son raisonnement. La volonté est, par nature, orientée vers le bien — c'est une thèse classique, platonicienne puis thomiste, que personne dans cette tradition ne rejette. Nul ne poursuit le mal en tant que mal ; on poursuit un bien apparent, sous une description trompeuse. Si l'on admet cela, alors une créature ne peut rejeter Dieu, qui est le bien même, qu'<em>à la faveur d'une ignorance ou d'une illusion</em>. Mais un choix fondé sur l'illusion n'est pas un choix libre — c'est précisément la définition d'une volonté entravée. Et un choix qui serait fait en pleine connaissance du bien réel ne pourrait pas être un rejet.</p>
<p>Conclusion : la damnation librement choisie est une notion contradictoire. Soit la créature voit clairement, et alors elle ne refuse pas ; soit elle refuse, et alors elle ne voyait pas clairement, et son refus ne l'engage pas éternellement.</p>
<p>Hart ajoute un second argument, sur la création. Si Dieu crée librement en connaissant d'avance l'issue, alors toute âme perdue est un coût qu'il a <em>accepté</em> en créant. Il n'y a pas de place, dans un acte de création libre et omniscient, pour un résultat non voulu. L'enfer n'est donc pas un accident du plan, il en fait partie — et un plan qui inclut une souffrance sans terme ne peut pas être l'œuvre d'un amour infini. Le choix est entre renoncer à la bonté de Dieu et renoncer à l'enfer éternel.</p>
<p>Il avance enfin un argument philologique, qu'il faut mentionner comme contesté : traducteur du Nouveau Testament, Hart soutient que l'adjectif grec <em>aiônios</em>, rendu par « éternel », signifie plutôt « de l'âge », « de la durée de l'éon », et n'implique pas une infinité. Les hellénistes sont divisés sur ce point, et il ne faut pas en faire le pivot d'une discussion.</p>

<h4>Le fait historique qu'on ignore</h4>
<p>C'est l'élément le plus utile du dossier, parce qu'il désarme l'objection d'innovation.</p>
<p><strong>Origène</strong>, au III<sup>e</sup> siècle, soutient l'<em>apocatastase</em>, la restauration finale de toutes choses. L'origénisme a été condamné au VI<sup>e</sup> siècle, et les historiens continuent de débattre de ce qui a été exactement condamné en 553, et par quelle autorité — le concile lui-même ou des anathèmes associés.</p>
<p>Mais voici le point : <strong>Grégoire de Nysse</strong>, l'un des trois grands Cappadociens, Père de l'Église en pleine communion, jamais condamné, tenu en très haute estime dans l'orthodoxie et le catholicisme, a soutenu une forme de restauration universelle. L'universalisme n'est donc pas une opinion marginale récupérée par la modernité : c'est une option qui a traversé la tradition, portée par un auteur dont personne ne contesterait l'autorité. Celui qui te dit que c'est « contraire à la tradition » se trompe sur la tradition.</p>
<p>Il existe par ailleurs une troisième position qu'on oublie toujours, et qui a sa cohérence : l'<strong>annihilationnisme</strong>, ou immortalité conditionnelle — les perdus ne souffrent pas éternellement, ils cessent simplement d'exister. Edward Fudge en a donné l'exposé de référence. Elle résout le problème moral sans nier le texte, et sa faiblesse est de rendre la mort seconde assez difficile à distinguer d'un non-événement.</p>

<h4>La défense, dans sa meilleure version</h4>
<p>Il faut la prendre au sérieux, parce que c'est la tienne et qu'elle n'est pas sans ressources.</p>
<p>Jerry Walls, dans <em>Hell: The Logic of Damnation</em> (1992), construit la réponse la plus complète. Il accorde à Hart que personne ne choisit le mal en tant que mal, et soutient qu'un agent peut néanmoins <strong>se former durablement</strong> en direction d'une préférence pour un bien inférieur — l'autonomie, l'auto-affirmation — au point de devenir incapable de vouloir autre chose. L'enfer n'est alors pas une sentence mais un état caractériel sédimenté, et la liberté y est préservée, non comme une délibération ponctuelle mais comme le produit d'une histoire. Walls ajoute, de façon notable, que cette position est compatible avec l'espoir que l'enfer soit vide.</p>
<p>La réplique de Hart est brutale et pertinente : un être qui est devenu <em>incapable</em> de vouloir son bien est un être diminué, et punir éternellement une incapacité n'est plus de la justice. La liberté qu'on invoque pour sauver la justice de Dieu est précisément celle que la damnation suppose détruite.</p>
<p>Reste une objection pratique à l'universalisme, souvent décisive dans les faits : il supprime le motif de la conversion. Réponse classique, et bonne : toute théologie de la grâce gratuite le supprime déjà, et — c'est le point kantien, qui recoupe la lecture sur le pari de Pascal — une adhésion motivée par la crainte du châtiment n'a de toute façon aucune valeur morale. Si l'enfer est nécessaire pour produire la foi, la foi qu'il produit ne vaut rien.</p>

<h4>Où cela te laisse</h4>
<p>Ta position initiale — les portes sont verrouillées de l'intérieur — est l'une des trois branches du triangle, et c'est celle qui sacrifie la souveraineté divine. C'est un prix assumable, et il faut l'assumer explicitement : tu soutiens que Dieu veut sauver tous et n'y parvient pas. Dit ainsi, cela cesse d'être une formule rassurante et redevient une thèse théologique lourde.</p>
<p>La question à laquelle tu dois répondre, et c'est la seule qui compte dans ce débat, tient en une ligne : <strong>qu'est-ce qui rend un refus irrévocable ?</strong> Un être fini, faillible, mal informé, façonné par une histoire qu'il n'a pas choisie — pourquoi l'une de ses décisions, prise dans ces conditions, devrait-elle valoir sans appel et sans fin ? Si tu n'as pas de réponse, l'enfer éternel ne tient plus par la liberté, et il faut lui trouver un autre fondement.</p>
`,
question: "Décide ce qui, chez un agent fini, pourrait rendre un choix définitivement irrévocable. Puis demande-toi si tu accepterais le même raisonnement appliqué à une décision humaine prise à vingt ans. Si non, explique ce que la mort ajoute — c'est tout l'enjeu.",
plus: "Thomas Talbott, <em>The Inescapable Love of God</em> (1999), pour le triangle inconsistant · David Bentley Hart, <em>That All Shall Be Saved</em> (2019) — polémique, et l'argument central est solide · Jerry Walls, <em>Hell: The Logic of Damnation</em> (1992), la meilleure défense · Grégoire de Nysse, <em>Discours catéchétique</em> · C. S. Lewis, <em>Le grand divorce</em>, pour la version littéraire de la porte verrouillée"
}

];

/* Un texte de la liste existante, un des tiens, et ainsi de suite tant qu'il
   y en a : sans ça, la lecture du jour enchaînerait douze takes d'affilée
   après quarante textes de philo et de finance. */
(function(){
  const A = Array.isArray(window.LECTURES) ? window.LECTURES : [], B = TAKE_LECS, out = [];
  const pas = Math.max(1, Math.round(A.length / (B.length + 1)));
  let j = 0;
  for (let i = 0; i < A.length; i++) {
    out.push(A[i]);
    if ((i + 1) % pas === 0 && j < B.length) out.push(B[j++]);
  }
  while (j < B.length) out.push(B[j++]);
  window.LECTURES = out;
})();
