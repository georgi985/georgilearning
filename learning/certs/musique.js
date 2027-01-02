/* Théorie musicale et harmonie pas à pas : cours FR (les versions anglaises sont dans musique.en.js, le parcours débutant dans musique-pas.js).
   Contenu original rédigé pour l'apprentissage ; chants et exemples inventés ou du domaine public. */
(function(){
const T = (head, rows) => '<div class="tablewrap"><table><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';

const modules = [
{ id:"m1", day:"Les bases", title:"Le son, les notes et la portée", html:`
<p class="lead">Avant d'harmoniser un chant, il faut savoir lire et nommer ce qu'on entend. Ce premier module explique ce qu'est un son musical, comment on nomme les notes et comment on les écrit sur une portée.</p>
<h2>Les quatre qualités d'un son</h2>
${T(["Qualité","Ce que c'est","Comment on l'écrit"],[
["Hauteur","Grave ou aigu. Elle dépend de la fréquence de vibration (le La du diapason vibre à 440 Hz).","La position de la note sur la portée."],
["Durée","Combien de temps le son dure.","La forme de la note (ronde, blanche, noire…), vue au module 2."],
["Intensité","Fort ou doux.","Les nuances : <i>p</i> (piano, doux), <i>f</i> (forte, fort), <i>mf</i>, <i>crescendo</i>…"],
["Timbre","La « couleur » qui distingue une flûte d'une guitare jouant la même note.","Le nom de l'instrument ou de la voix en début de portée."]])}
<h2>Le nom des notes</h2>
<p>Il existe sept noms de notes, qui reviennent en boucle du grave vers l'aigu. Les pays francophones utilisent les syllabes, les pays anglophones et les grilles d'accords utilisent des lettres :</p>
${T(["Français","Do","Ré","Mi","Fa","Sol","La","Si"],[["Lettre (anglais, accords)","C","D","E","F","G","A","B"]])}
<p>Après Si, on retrouve Do, mais plus aigu : la distance entre deux Do successifs s'appelle une <b>octave</b>. Deux notes à l'octave sonnent comme « la même note », l'une plus aiguë que l'autre. C'est pour cela qu'un homme et une femme qui chantent « la même mélodie » chantent en réalité à une octave d'écart.</p>
<h2>La portée et les clés</h2>
<p>La <b>portée</b> est formée de cinq lignes et quatre interlignes, comptés de bas en haut. Une note placée plus haut sonne plus aigu. Pour les notes trop graves ou trop aiguës, on ajoute de petites <b>lignes supplémentaires</b>.</p>
<p>La <b>clé</b>, au début de la portée, donne le nom d'une ligne ; toutes les autres notes s'en déduisent.</p>
${T(["Clé","Ligne repère","Pour qui"],[
["Clé de sol","Le Sol sur la 2e ligne","Voix de femmes et d'enfants, flûte, violon, main droite du piano, guitare (qui sonne une octave plus bas que l'écrit)."],
["Clé de fa (4e ligne)","Le Fa sur la 4e ligne","Voix de basse, contrebasse, main gauche du piano."],
["Clé d'ut (3e ou 4e ligne)","Le Do sur la ligne de la clé","Alto (3e ligne), parfois violoncelle et trombone (4e ligne)."]])}
<div class="box key"><h4>À retenir en clé de sol</h4><p>Lignes de bas en haut : <b>Mi, Sol, Si, Ré, Fa</b>. Interlignes : <b>Fa, La, Do, Mi</b>. Le Do central (le Do au milieu du clavier du piano) se place sur une ligne supplémentaire sous la portée en clé de sol, et sur une ligne supplémentaire au-dessus en clé de fa.</p></div>
<div class="box key"><h4>À retenir en clé de fa</h4><p>Lignes de bas en haut : <b>Sol, Si, Ré, Fa, La</b>. Interlignes : <b>La, Do, Mi, Sol</b>.</p></div>
<h2>Numéroter les octaves</h2>
<p>Pour dire de quel Do on parle, on numérote les octaves. Attention, deux conventions existent :</p>
${T(["Convention","Do central","La du diapason (440 Hz)"],[
["Internationale (scientifique), utilisée dans ce cours et dans les logiciels","C4 (Do4)","A4"],
["Française traditionnelle","Do3","La3"]])}
<p>Dans la suite du cours, « Do4 » désigne toujours le Do central.</p>
<h2>Le clavier, un outil pour tout comprendre</h2>
<p>Même si tu joues de la guitare ou de la flûte, le clavier du piano est la meilleure image de la musique occidentale : les touches blanches donnent les sept notes Do, Ré, Mi, Fa, Sol, La, Si ; les touches noires, groupées par deux et par trois, donnent les notes intermédiaires (module 3). Le Do est toujours la touche blanche juste à gauche d'un groupe de deux touches noires.</p>
<div class="box tip"><h4>Conseil de travail</h4><p>Installe un logiciel de partition gratuit (par exemple MuseScore) : tu y écris les exercices du cours et tu les entends immédiatement. C'est aussi l'outil qui te servira plus tard pour tes arrangements.</p></div>
`},
{ id:"m2", day:"Les bases", title:"Le rythme, la mesure et le tempo", html:`
<p class="lead">La hauteur dit « quelle note », le rythme dit « quand et combien de temps ». Ce module présente les figures de notes, les silences et la mesure, indispensables pour lire un chant et écrire un accompagnement.</p>
<h2>Les figures de notes et leurs silences</h2>
<p>Chaque figure vaut la moitié de la précédente. Dans une mesure où la noire vaut un temps :</p>
${T(["Figure","Valeur (noire = 1 temps)","Silence de même durée"],[
["Ronde","4 temps","Pause"],
["Blanche","2 temps","Demi-pause"],
["Noire","1 temps","Soupir"],
["Croche","1/2 temps","Demi-soupir"],
["Double croche","1/4 de temps","Quart de soupir"]])}
<h2>Allonger une note : le point et la liaison</h2>
<ul><li>Le <b>point</b> placé après une note ajoute la moitié de sa valeur : une blanche pointée vaut 2 + 1 = 3 temps ; une noire pointée vaut 1 + 1/2 = 1,5 temps.</li>
<li>La <b>liaison de durée</b> (petite courbe entre deux notes de même hauteur) additionne les deux durées : on ne rejoue pas la seconde note. Elle permet de prolonger une note au-delà de la barre de mesure.</li></ul>
<h2>La mesure</h2>
<p>La musique est découpée en <b>mesures</b> séparées par des barres verticales. Le <b>chiffrage</b> (deux nombres en début de morceau) indique le contenu de chaque mesure :</p>
${T(["Chiffrage","Lecture","Exemples de styles"],[
["4/4 (ou C)","4 temps, la noire vaut un temps","Pop, gospel, la plupart des chants"],
["3/4","3 temps, la noire vaut un temps","Valse, nombreux cantiques"],
["2/4","2 temps, la noire vaut un temps","Marche, polka"],
["6/8","2 temps, chaque temps vaut une noire pointée (3 croches)","Berceuses, beaucoup de rythmes africains et antillais"]])}
<p>On distingue les <b>mesures simples</b> (le temps se divise en deux : 2/4, 3/4, 4/4) et les <b>mesures composées</b> (le temps se divise en trois : 6/8, 9/8, 12/8). Dans une mesure, tous les temps n'ont pas le même poids : en 4/4, le 1er temps est le plus fort, le 3e est assez fort, le 2e et le 4e sont faibles.</p>
<h2>Syncope et contretemps</h2>
<ul><li><b>Contretemps</b> : une note jouée sur la partie faible du temps, avec un silence sur la partie forte.</li>
<li><b>Syncope</b> : une note attaquée sur un temps faible (ou une partie faible) et prolongée sur le temps fort suivant. C'est ce qui donne son balancement au gospel, au jazz, à la rumba ou au mbalax.</li></ul>
<h2>Le tempo</h2>
<p>Le tempo est la vitesse de la pulsation, exprimée en battements par minute (par exemple noire = 72) ou par un mot italien : <i>Largo</i> (très lent), <i>Adagio</i> (lent), <i>Andante</i> (allant, au pas), <i>Moderato</i>, <i>Allegro</i> (rapide), <i>Presto</i> (très rapide). Un métronome, ou une application, donne ce tempo.</p>
<div class="box key"><h4>Pourquoi c'est important pour l'harmonie</h4><p>Les accords changent en général sur les temps forts. Savoir où tombent les temps forts d'un chant, c'est déjà savoir où placer les changements d'accords (module 8).</p></div>
`},
{ id:"m3", day:"Les bases", title:"Tons, demi-tons et gamme majeure", html:`
<p class="lead">Ce module explique les altérations (dièse, bémol) et construit la gamme majeure, la « règle du jeu » sur laquelle reposent les accords et l'harmonie.</p>
<h2>Le demi-ton et le ton</h2>
<p>Le <b>demi-ton</b> est la plus petite distance utilisée dans la musique occidentale : c'est l'écart entre deux touches voisines du piano (blanche et noire, ou deux blanches sans noire entre elles), ou entre deux cases voisines d'une même corde de guitare. Un <b>ton</b> vaut deux demi-tons.</p>
<p>Entre les touches blanches, il y a un ton partout, sauf entre <b>Mi et Fa</b> et entre <b>Si et Do</b>, où il n'y a qu'un demi-ton (pas de touche noire entre elles).</p>
<h2>Les altérations</h2>
${T(["Signe","Nom","Effet"],[
["♯","Dièse","Hausse la note d'un demi-ton (Fa♯ = touche noire à droite de Fa)."],
["♭","Bémol","Baisse la note d'un demi-ton (Si♭ = touche noire à gauche de Si)."],
["♮","Bécarre","Annule un dièse ou un bémol."],
["𝄪 / 𝄫","Double dièse / double bémol","Hausse ou baisse de deux demi-tons (rares, utiles en mineur)."]])}
<p>Une même touche peut porter deux noms : Fa♯ et Sol♭ sonnent pareil. On parle de notes <b>enharmoniques</b>. Le bon nom dépend de la tonalité, comme l'orthographe d'un mot dépend de la phrase.</p>
<p>Une altération écrite devant une note (altération <b>accidentelle</b>) vaut jusqu'à la fin de la mesure pour cette note à cette hauteur.</p>
<h2>La gamme majeure</h2>
<p>Une gamme est une suite de notes conjointes d'une note à son octave. La gamme <b>majeure</b> suit toujours le même schéma :</p>
<div class="box key"><h4>Formule de la gamme majeure</h4><p><b>Ton – Ton – Demi-ton – Ton – Ton – Ton – Demi-ton</b></p><p>Do majeur, sur les seules touches blanches : Do – Ré – Mi – Fa – Sol – La – Si – Do. Les demi-tons tombent entre le 3e et le 4e degré (Mi-Fa) et entre le 7e et le 8e (Si-Do).</p></div>
<p>Pour construire une gamme majeure sur une autre note, on applique la formule et on ajoute les altérations nécessaires. Exemple en Sol : Sol – La – Si – Do – Ré – Mi – <b>Fa♯</b> – Sol. Sans le Fa♯, il y aurait un demi-ton entre Mi et Fa au lieu d'un ton, puis un ton entre Fa et Sol au lieu d'un demi-ton.</p>
<h2>Les degrés et leurs noms</h2>
<p>Chaque note de la gamme s'appelle un <b>degré</b>, numéroté en chiffres romains. Ces numéros servent ensuite à nommer les accords.</p>
${T(["Degré","Nom","En Do majeur","Rôle"],[
["I","Tonique","Do","Note de repos, « maison »."],
["II","Sus-tonique","Ré","Prépare souvent la dominante."],
["III","Médiante","Mi","Décide si le mode est majeur ou mineur."],
["IV","Sous-dominante","Fa","Éloigne de la tonique."],
["V","Dominante","Sol","Tension qui appelle le retour à la tonique."],
["VI","Sus-dominante","La","Tonique de la relative mineure (module 5)."],
["VII","Sensible","Si","À un demi-ton sous la tonique, elle « veut » monter vers elle."]])}
<h2>L'armure</h2>
<p>Plutôt que d'écrire Fa♯ à chaque fois dans un morceau en Sol majeur, on place le dièse une fois pour toutes en début de portée, juste après la clé : c'est l'<b>armure</b>. Elle indique la tonalité (module 5).</p>
<div class="box tip"><h4>Transposer</h4><p>Transposer un chant, c'est le déplacer vers une autre tonalité en gardant les mêmes degrés. Si un chant en Do est trop aigu pour ta chorale, tu peux le passer en Si♭ : chaque note descend d'un ton. C'est une des premières décisions d'un arrangeur.</p></div>
`},
{ id:"m4", day:"Les bases", title:"Les intervalles", html:`
<p class="lead">Un intervalle est la distance entre deux notes. C'est la brique de base des accords : un accord n'est qu'un empilement d'intervalles. Savoir les nommer et les entendre est indispensable pour harmoniser.</p>
<h2>Le nom d'un intervalle : le nombre</h2>
<p>On compte les noms de notes, <b>en incluant les deux notes</b> : de Do à Mi, on compte Do, Ré, Mi, soit trois notes : c'est une <b>tierce</b>. De Do à Sol : une <b>quinte</b>. Seconde, tierce, quarte, quinte, sixte, septième, octave.</p>
<h2>La qualité : compter les demi-tons</h2>
<p>Deux tierces n'ont pas forcément la même taille : Do-Mi fait 4 demi-tons, Ré-Fa seulement 3. On précise donc la <b>qualité</b> : majeure, mineure, juste, augmentée, diminuée.</p>
${T(["Intervalle","Demi-tons","Exemple depuis Do","Caractère"],[
["Seconde mineure","1","Do – Ré♭","Très tendue, grinçante"],
["Seconde majeure","2","Do – Ré","Tendue, mouvement de mélodie"],
["Tierce mineure","3","Do – Mi♭","Douce, un peu triste"],
["Tierce majeure","4","Do – Mi","Lumineuse"],
["Quarte juste","5","Do – Fa","Ouverte, un peu suspendue"],
["Quarte augmentée / quinte diminuée (triton)","6","Do – Fa♯ / Do – Sol♭","Très instable, appelle une résolution"],
["Quinte juste","7","Do – Sol","Stable, « vide »"],
["Sixte mineure","8","Do – La♭","Douce, expressive"],
["Sixte majeure","9","Do – La","Chaude, chantante"],
["Septième mineure","10","Do – Si♭","Tension modérée (accord de dominante)"],
["Septième majeure","11","Do – Si","Tension douce, couleur jazz"],
["Octave juste","12","Do – Do","Fusion totale"]])}
<p>Les secondes, tierces, sixtes et septièmes sont <b>majeures ou mineures</b>. Les quartes, quintes et octaves sont <b>justes</b>. Un intervalle agrandi d'un demi-ton devient <b>augmenté</b> ; rétréci d'un demi-ton, il devient <b>diminué</b>.</p>
<h2>Consonances et dissonances</h2>
${T(["Famille","Intervalles","Usage en harmonie"],[
["Consonances parfaites","Unisson, quinte juste, octave","Très stables ; attention aux enchaînements parallèles (module 9)."],
["Consonances imparfaites","Tierces et sixtes","Le cœur de l'harmonie : deux voix en tierces ou en sixtes sonnent toujours bien."],
["Dissonances","Secondes, septièmes, triton (et la quarte au-dessus de la basse)","Créent une tension qui doit se résoudre vers une consonance."]])}
<h2>Renverser un intervalle</h2>
<p>Renverser, c'est passer la note grave à l'octave supérieure : Do-Mi (tierce) devient Mi-Do (sixte). Règles : le nombre devient <b>9 moins le nombre</b> (tierce → sixte, seconde → septième, quarte → quinte) ; majeur devient mineur et inversement ; juste reste juste ; augmenté devient diminué.</p>
<h2>Entendre les intervalles</h2>
<p>Un moyen simple est d'associer chaque intervalle au début d'un air que tu connais bien (un cantique, un hymne national, une comptine). Choisis tes propres repères et chante-les chaque jour : l'oreille est la première qualité d'un harmoniste.</p>
<div class="box key"><h4>Astuce de guitariste</h4><p>Sur une même corde, une case = un demi-ton. Une tierce majeure = 4 cases, une quinte juste = 7 cases. Entre deux cordes voisines (sauf Sol-Si), il y a une quarte juste.</p></div>
`},
{ id:"m5", day:"Les bases", title:"Le mode mineur et les tonalités", html:`
<p class="lead">Beaucoup de chants sont en mineur. Ce module présente les trois formes de la gamme mineure, les armures de toutes les tonalités et le cycle des quintes, la carte routière de l'harmonie.</p>
<h2>Les trois gammes mineures</h2>
${T(["Forme","Formule / règle","La mineur","Usage"],[
["Naturelle","T – ½ – T – T – ½ – T – T","La Si Do Ré Mi Fa Sol La","Mélodies, musique populaire"],
["Harmonique","Naturelle avec le 7e degré haussé d'un demi-ton","La Si Do Ré Mi Fa <b>Sol♯</b> La","Harmonie : crée une vraie sensible et un accord de dominante majeur"],
["Mélodique","En montant : 6e et 7e degrés haussés ; en descendant : forme naturelle","La Si Do Ré Mi <b>Fa♯ Sol♯</b> La","Mélodies qui montent vers la tonique"]])}
<p>La différence essentielle entre majeur et mineur tient à la <b>tierce</b> au-dessus de la tonique : majeure (4 demi-tons) en majeur, mineure (3 demi-tons) en mineur.</p>
<h2>Tonalités relatives</h2>
<p>Chaque tonalité majeure a une <b>relative mineure</b> qui a la même armure. Sa tonique se trouve sur le 6e degré de la gamme majeure, soit une tierce mineure plus bas : Do majeur et La mineur, Sol majeur et Mi mineur, Fa majeur et Ré mineur.</p>
<p>Pour savoir si un morceau avec un dièse est en Sol majeur ou en Mi mineur : regarde la dernière note de la basse (souvent la tonique) et cherche des Ré♯ (la sensible de Mi mineur).</p>
<h2>Les armures</h2>
<p>Les dièses s'ajoutent toujours dans cet ordre : <b>Fa, Do, Sol, Ré, La, Mi, Si</b>. Les bémols dans l'ordre inverse : <b>Si, Mi, La, Ré, Sol, Do, Fa</b>.</p>
${T(["Armure","Majeur","Mineur relatif","Armure","Majeur","Mineur relatif"],[
["Rien","Do","La","—","—","—"],
["1♯","Sol","Mi","1♭","Fa","Ré"],
["2♯","Ré","Si","2♭","Si♭","Sol"],
["3♯","La","Fa♯","3♭","Mi♭","Do"],
["4♯","Mi","Do♯","4♭","La♭","Fa"],
["5♯","Si","Sol♯","5♭","Ré♭","Si♭"],
["6♯","Fa♯","Ré♯","6♭","Sol♭","Mi♭"],
["7♯","Do♯","La♯","7♭","Do♭","La♭"]])}
<div class="box key"><h4>Deux astuces pour lire une armure majeure</h4><p><b>Avec des dièses</b> : la tonique est un demi-ton au-dessus du dernier dièse (dernier dièse Do♯ → Ré majeur). <b>Avec des bémols</b> : la tonique est l'avant-dernier bémol (Si♭, Mi♭ → Si♭ majeur) ; avec un seul bémol, c'est Fa majeur.</p></div>
<h2>Le cycle des quintes</h2>
<p>Si l'on part de Do et que l'on monte de quinte en quinte (Do, Sol, Ré, La…), chaque nouvelle tonalité prend un dièse de plus. En descendant de quinte en quinte (Do, Fa, Si♭, Mi♭…), chaque tonalité prend un bémol de plus. Disposées en cercle comme une horloge, ces tonalités forment le <b>cycle des quintes</b>.</p>
<p>Ce cercle sert à tout : les tonalités <b>voisines</b> (à une case) partagent six notes sur sept, ce qui rend la modulation entre elles naturelle ; les accords les plus utilisés d'une tonalité (I, IV, V) sont trois cases voisines du cercle.</p>
<h2>La modulation</h2>
<p>Moduler, c'est changer de tonalité au cours d'un morceau. On le repère à l'apparition d'altérations accidentelles régulières et d'une nouvelle cadence. Les modulations les plus courantes vont vers les tons voisins : vers la dominante (Do → Sol), vers la relative (Do → La mineur). En arrangement, on entend souvent une montée d'un ton ou d'un demi-ton pour le dernier refrain.</p>
`},
{ id:"m6", day:"L'harmonie", title:"Les accords : triades, renversements et septièmes", html:`
<p class="lead">Un accord est un ensemble d'au moins trois notes jouées ensemble. Ce module explique comment les construire, les nommer avec les deux systèmes courants (grilles et chiffres romains) et les placer sur une gamme.</p>
<h2>La triade : trois notes en tierces</h2>
<p>On part d'une note, la <b>fondamentale</b>, et on empile deux tierces : fondamentale, <b>tierce</b>, <b>quinte</b>. Do – Mi – Sol est l'accord de Do majeur.</p>
${T(["Type","Tierces empilées (du bas)","Exemple sur Do","Symbole de grille","Couleur"],[
["Majeur","Majeure + mineure","Do – Mi – Sol","C","Stable, lumineux"],
["Mineur","Mineure + majeure","Do – Mi♭ – Sol","Cm","Stable, sombre"],
["Diminué","Mineure + mineure","Do – Mi♭ – Sol♭","Cdim ou C°","Tendu, instable"],
["Augmenté","Majeure + majeure","Do – Mi – Sol♯","Caug ou C+","Suspendu, étrange"]])}
<h2>Les accords de la gamme majeure</h2>
<p>En construisant une triade sur chaque degré avec les seules notes de la gamme, on obtient toujours la même suite de types. C'est le tableau le plus important du cours.</p>
${T(["Degré","I","II","III","IV","V","VI","VII"],[
["Type","Majeur","Mineur","Mineur","Majeur","Majeur","Mineur","Diminué"],
["Chiffre romain","I","ii","iii","IV","V","vi","vii°"],
["En Do majeur","C","Dm","Em","F","G","Am","Bdim"],
["En Sol majeur","G","Am","Bm","C","D","Em","F♯dim"]])}
<p>Dans beaucoup de manuels, on écrit les accords majeurs en chiffres romains majuscules et les mineurs en minuscules. En mineur harmonique, l'accord du Ve degré devient majeur (Mi – Sol♯ – Si en La mineur) grâce à la sensible.</p>
<h2>Les renversements</h2>
<p>La note la plus grave, la <b>basse</b>, n'est pas forcément la fondamentale :</p>
${T(["Position","Note à la basse","Chiffrage classique","Notation de grille","Effet"],[
["État fondamental","Fondamentale","5 (ou rien)","C","Stable"],
["Premier renversement","Tierce","6","C/E","Plus léger, fluide"],
["Second renversement","Quinte","6/4","C/G","Instable, usage limité (cadence, passage)"]])}
<p>Les renversements permettent d'écrire une ligne de basse qui avance par petits pas au lieu de sauter : C – C/B – Am – Am/G – F, par exemple.</p>
<h2>Les accords de septième</h2>
<p>En ajoutant une tierce de plus, on obtient un accord de quatre sons.</p>
${T(["Nom","Construction","Exemple","Grille","Usage"],[
["Septième de dominante","Accord majeur + septième mineure","Sol – Si – Ré – Fa","G7","Sur le Ve degré ; tension qui appelle la tonique"],
["Septième majeure","Accord majeur + septième majeure","Do – Mi – Sol – Si","Cmaj7","Couleur douce (jazz, gospel, variété)"],
["Mineur septième","Accord mineur + septième mineure","Ré – Fa – La – Do","Dm7","Sur le IIe degré, avant V7"],
["Demi-diminué","Accord diminué + septième mineure","Si – Ré – Fa – La","Bm7♭5 (ø)","IIe degré en mineur"],
["Septième diminuée","Accord diminué + septième diminuée","Sol♯ – Si – Ré – Fa","G♯dim7 (°7)","Très tendu, passage"]])}
<h2>Autres symboles courants dans les grilles</h2>
<ul><li><b>sus4 / sus2</b> : la tierce est remplacée par la quarte ou la seconde (Csus4 = Do – Fa – Sol) ; l'accord est « suspendu » et se résout souvent sur l'accord normal.</li>
<li><b>add9</b> : on ajoute la neuvième (le Ré au-dessus de l'octave) sans la septième.</li>
<li><b>6</b> : on ajoute la sixte (C6 = Do – Mi – Sol – La).</li>
<li><b>Barre oblique</b> : la note après la barre est la basse (G/B = accord de Sol avec Si à la basse).</li></ul>
<div class="box key"><h4>Chiffrage des renversements de septième</h4><p>État fondamental : 7. Premier renversement : 6/5. Deuxième : 4/3. Troisième (septième à la basse) : 2 (ou 4/2). La septième à la basse descend ensuite d'un degré.</p></div>
`},
{ id:"m7", day:"L'harmonie", title:"Fonctions harmoniques, cadences et enchaînements", html:`
<p class="lead">Les accords ne se valent pas : certains reposent, d'autres créent de la tension. Comprendre ces fonctions permet de choisir les bons accords et de ponctuer un chant comme on ponctue une phrase.</p>
<h2>Les trois fonctions</h2>
${T(["Fonction","Accords principaux","Accords de remplacement","Rôle"],[
["Tonique (T)","I","vi (et iii)","Repos, point de départ et d'arrivée."],
["Sous-dominante (SD)","IV","ii","Éloignement, préparation."],
["Dominante (D)","V, V7","vii°","Tension maximale qui appelle la tonique."]])}
<p>Le mouvement naturel de l'harmonie tonale est <b>T → SD → D → T</b>. Les accords qui partagent deux notes ont la même fonction : vi (La – Do – Mi) remplace souvent I (Do – Mi – Sol) ; ii (Ré – Fa – La) remplace souvent IV (Fa – La – Do).</p>
<h2>Pourquoi la dominante appelle la tonique</h2>
<p>L'accord V7 (Sol – Si – Ré – Fa en Do) contient la <b>sensible</b> Si, qui veut monter vers Do, et la septième Fa, qui veut descendre vers Mi. Entre les deux, il y a un triton, l'intervalle le plus instable. Sa résolution sur l'accord de Do donne une forte impression d'arrivée.</p>
<h2>Les cadences : la ponctuation de la musique</h2>
${T(["Cadence","Enchaînement","Effet","Équivalent en ponctuation"],[
["Parfaite","V → I (les deux à l'état fondamental, tonique à la mélodie pour la plus conclusive)","Conclusion complète","Point final"],
["Demi-cadence","… → V (on s'arrête sur la dominante)","Suspension, attente de la suite","Virgule, point-virgule"],
["Plagale","IV → I","Conclusion douce, « Amen » des cantiques","Point, ton apaisé"],
["Rompue (ou évitée)","V → vi","Surprise : on attendait I","Points de suspension"]])}
<h2>Les enchaînements les plus courants</h2>
${T(["Enchaînement","En Do majeur","Où on l'entend"],[
["I – IV – V – I","C – F – G – C","Cantiques, folk, musique populaire"],
["I – V – vi – IV","C – G – Am – F","Innombrables chansons pop et chants de louange"],
["I – vi – IV – V","C – Am – F – G","Ballades des années 1950, doo-wop"],
["ii – V – I","Dm7 – G7 – Cmaj7","Jazz, gospel"],
["Marche de quintes (vi – ii – V – I)","Am – Dm – G – C","Enchaînement très fort, chaque basse descend d'une quinte"]])}
<h2>Les bonnes habitudes</h2>
<ul><li>Les enchaînements les plus solides font bouger la basse par <b>quinte descendante</b> (ou quarte montante) : ii → V → I.</li>
<li>Après V, on va presque toujours vers I (ou vi pour une cadence rompue) ; V → IV est plus rare en style classique, fréquent en blues et rock.</li>
<li>Le second renversement de la tonique (I 6/4) placé juste avant V sur un temps fort est une formule classique de cadence : il retarde et renforce l'arrivée de la dominante.</li></ul>
<div class="box key"><h4>Le blues en douze mesures</h4><p>I – I – I – I | IV – IV – I – I | V – IV – I – V. En Do : C7 – C7 – C7 – C7 | F7 – F7 – C7 – C7 | G7 – F7 – C7 – G7. C'est une excellente grille pour s'entraîner à l'accompagnement.</p></div>
`},
{ id:"m8", day:"L'harmonie", title:"Harmoniser une mélodie", html:`
<p class="lead">Voici le cœur de ton objectif : partir d'une mélodie seule (un chant, un cantique, une chanson) et lui trouver des accords. La méthode suivante fonctionne pour n'importe quel style.</p>
<h2>Étape 1 : analyser la mélodie</h2>
<ul><li>Trouve la <b>tonalité</b> : armure, dernière note (souvent la tonique), notes altérées.</li>
<li>Repère la <b>mesure</b> et les <b>temps forts</b>.</li>
<li>Découpe le chant en <b>phrases</b> (souvent de 4 mesures) et repère la fin de chaque phrase : c'est là que tomberont les cadences.</li></ul>
<h2>Étape 2 : décider du rythme harmonique</h2>
<p>Le <b>rythme harmonique</b> est la fréquence des changements d'accords. Pour débuter : un accord par mesure, ou un par demi-mesure en 4/4. Un chant lent accepte un accord par temps ; un chant rapide, un accord toutes les deux mesures.</p>
<h2>Étape 3 : notes réelles et notes étrangères</h2>
<p>Sur chaque temps fort, la note de la mélodie doit en principe appartenir à l'accord : c'est une <b>note réelle</b>. Les autres notes, surtout sur les temps faibles, peuvent être des <b>notes étrangères</b> :</p>
${T(["Note étrangère","Définition","Exemple sur un accord de Do"],[
["Note de passage","Relie par mouvement conjoint deux notes réelles différentes","Do – <b>Ré</b> – Mi"],
["Broderie","S'écarte d'un degré puis revient sur la même note","Mi – <b>Fa</b> – Mi"],
["Appoggiature","Dissonance sur le temps fort qui se résout ensuite par mouvement conjoint","<b>Fa</b> (temps fort) → Mi"],
["Retard","Note de l'accord précédent prolongée puis résolue vers le bas","Fa tenu de l'accord de Fa, puis Mi"],
["Anticipation","Note de l'accord suivant jouée en avance","Do joué juste avant l'accord de Do"]])}
<h2>Étape 4 : choisir les accords</h2>
<p>Chaque note de la gamme appartient à <b>trois accords</b> de la tonalité. La note Do, en Do majeur, appartient à C (fondamentale), Am (tierce) et F (quinte).</p>
${T(["Note de la mélodie (Do majeur)","Accords possibles"],[
["Do","C, Am, F"],["Ré","G, Dm, Bdim (ou G7)"],["Mi","C, Em, Am"],["Fa","F, Dm, G7 (septième)"],["Sol","C, G, Em"],["La","F, Am, Dm"],["Si","G, Em, Bdim"]])}
<p>On choisit en commençant par la <b>fin</b> : place d'abord les cadences (V – I à la fin du chant, V à la fin des phrases intermédiaires), puis remplis le reste avec le mouvement T → SD → D → T.</p>
<h2>Étape 5 : la ligne de basse</h2>
<p>La basse est la deuxième mélodie la plus importante. Vérifie qu'elle avance bien : fondamentales aux cadences, renversements pour créer des marches conjointes ailleurs, et de préférence un mouvement <b>contraire</b> à la mélodie (quand la mélodie monte, la basse descend).</p>
<h2>Étape 6 : enrichir</h2>
<ul><li>Remplacer I par vi ou IV par ii pour varier.</li>
<li>Ajouter des septièmes (V7, ii7) et des couleurs (maj7, add9) selon le style.</li>
<li>Utiliser une <b>dominante secondaire</b> : la dominante d'un autre accord que I. Par exemple D7 (V7 de V) avant G en Do majeur : le Fa♯ attire vers Sol. On écrit V7/V.</li></ul>
<div class="box"><h4>Exemple guidé</h4><p>Mélodie en Do majeur, 4/4, une phrase de 4 mesures, notes sur les premiers temps : Mi | Fa | Ré | Do.</p>
<p>Fin de phrase sur Do : cadence parfaite, donc <b>G7 → C</b> dans les mesures 3 et 4 (Ré appartient à G7). Mesure 1 sur Mi : <b>C</b> (départ en tonique). Mesure 2 sur Fa : <b>F</b> ou <b>Dm</b> (sous-dominante). Résultat : C | F | G7 | C, soit I – IV – V7 – I. Avec Dm à la mesure 2 : C | Dm | G7 | C, soit I – ii – V7 – I, plus fluide (ii et V7 ont la note Fa en commun).</p></div>
`},
{ id:"m9", day:"L'harmonie", title:"L'écriture à quatre voix (SATB)", html:`
<p class="lead">Harmoniser un chant pour une chorale, c'est écrire quatre lignes chantables qui forment ensemble les accords : soprano, alto, ténor et basse. Ce module donne les règles classiques de la conduite des voix, qui restent la base de tout arrangement vocal.</p>
<h2>Les quatre voix et leurs tessitures</h2>
${T(["Voix","Tessiture confortable (Do4 = Do central)","Écriture"],[
["Soprano","Do4 – Sol5 (jusqu'à La5)","Clé de sol, souvent la mélodie"],
["Alto","Sol3 – Do5 (jusqu'à Ré5)","Clé de sol"],
["Ténor","Do3 – Sol4 (jusqu'à La4)","Clé de sol avec un petit 8 dessous (sonne une octave plus bas) ou clé de fa"],
["Basse","Mi2 – Do4 (jusqu'à Ré4)","Clé de fa"]])}
<p>Pour une chorale d'amateurs, reste dans la partie centrale de chaque tessiture et évite les notes extrêmes tenues longtemps.</p>
<h2>Disposer un accord</h2>
<ul><li>Trois notes pour quatre voix : on <b>double</b> une note. À l'état fondamental, double de préférence la <b>fondamentale</b>.</li>
<li>Ne double <b>jamais la sensible</b> (le 7e degré) : elle a une seule résolution possible et les deux voix feraient des octaves parallèles.</li>
<li>Écarts : pas plus d'une octave entre soprano et alto, ni entre alto et ténor. La basse peut s'éloigner davantage du ténor.</li>
<li>Pas de <b>croisement</b> : chaque voix reste sous la voix plus aiguë.</li></ul>
<h2>Enchaîner les accords : la conduite des voix</h2>
<ol><li>Si deux accords ont une <b>note commune</b>, garde-la dans la même voix.</li>
<li>Déplace les autres voix vers la note la plus proche (mouvement <b>conjoint</b>).</li>
<li>Favorise le <b>mouvement contraire</b> entre la basse et le soprano.</li>
<li>La sensible monte vers la tonique ; la septième d'un accord descend d'un degré.</li></ol>
<h2>Les fautes à éviter</h2>
${T(["Faute","Description","Pourquoi"],[
["Quintes parallèles","Deux voix à distance de quinte juste qui bougent ensemble vers une autre quinte juste","Les deux voix fusionnent et l'on perd l'indépendance des lignes"],
["Octaves parallèles","Même chose à l'octave ou à l'unisson","Une voix « disparaît » dans l'autre"],
["Quintes et octaves directes (cachées)","Arrivée sur une quinte ou une octave par mouvement direct aux voix extrêmes, avec un saut au soprano","Effet similaire, plus léger ; toléré si le soprano avance par degré"],
["Intervalles mélodiques difficiles","Seconde augmentée, triton, saut de septième","Difficiles à chanter juste"],
["Sensible doublée ou non résolue","Voir plus haut","Sonorité lourde et cadence faible"]])}
<div class="box key"><h4>Vérifier une harmonisation</h4><p>Pour chaque paire de voix (il y en a six : S-A, S-T, S-B, A-T, A-B, T-B), compare les intervalles d'un accord à l'autre. Si tu lis « quinte puis quinte » ou « octave puis octave » avec les deux voix qui bougent, corrige en changeant la disposition ou la doublure.</p></div>
<h2>Exemple : I – IV – V – I en Do majeur</h2>
${T(["Voix","C","F","G","C"],[
["Soprano","Mi4","Fa4","Ré4","Do4"],
["Alto","Do4","Do4","Si3","Do4"],
["Ténor","Sol3","La3","Sol3","Mi3"],
["Basse","Do3","Fa2","Sol2","Do3"]])}
<p>L'alto garde le Do commun entre C et F ; à la fin, le ténor descend de Sol à Mi pour apporter la tierce ; la sensible Si (alto) monte vers Do ; le soprano avance par degrés et la basse saute de fondamentale en fondamentale. Dans l'accord final, la fondamentale est triplée et la quinte est omise : c'est permis. On peut omettre la quinte d'un accord, jamais la <b>tierce</b>, qui décide du mode.</p>
`},
{ id:"m10", day:"L'arrangement", title:"Arranger un chant", html:`
<p class="lead">Arranger, c'est décider qui joue ou chante quoi, à quel moment, pour servir le chant. Ce dernier module propose une méthode complète, du choix de la tonalité à la partition finale, pour une chorale et pour un accompagnement instrumental.</p>
<h2>1. Étudier le chant</h2>
<ul><li>La <b>forme</b> : couplet, refrain, pont ; souvent notée A, B, C (par exemple A A B A, ou couplet – refrain – couplet – refrain – pont – refrain).</li>
<li>Le <b>caractère</b> : joyeux, méditatif, festif ; le texte guide les choix.</li>
<li>L'<b>ambitus</b> : écart entre la note la plus grave et la plus aiguë de la mélodie.</li></ul>
<h2>2. Choisir la formation et la tonalité</h2>
<p>Qui est disponible : chorale à 2, 3 ou 4 voix, soliste, piano, guitare, basse, percussions, vents ? Choisis la tonalité qui place la mélodie au milieu de la tessiture de ceux qui la chantent, quitte à transposer.</p>
<h2>3. Écrire pour la chorale</h2>
${T(["Technique","Description","Effet"],[
["Unisson","Toutes les voix chantent la mélodie (éventuellement à l'octave)","Force, clarté du texte ; idéal pour un premier couplet"],
["Deux voix en tierces ou en sixtes","Une seconde voix suit la mélodie une tierce (ou une sixte) en dessous, en restant dans la gamme","Simple et toujours agréable"],
["Bourdon","Une voix tient une note (souvent la tonique ou la quinte)","Stabilité, ambiance"],
["Homorythmie","Toutes les voix chantent le même rythme en accords","Texte bien compris, style cantique"],
["Contre-chant","Une voix chante une autre mélodie, souvent en notes longues quand la mélodie bouge","Richesse, relance l'intérêt"],
["Appel et réponse","Un soliste chante une phrase, le chœur répond","Très présent dans les musiques africaines et le gospel"],
["Accords sur des syllabes","Les voix accompagnent sur « ou », « a », « m »","Fond doux sous un soliste"]])}
<p>Une progression classique pour un chant en plusieurs couplets : couplet 1 à l'unisson, refrain à deux voix, couplet 2 avec contre-chant, refrain final à quatre voix, éventuellement un ton plus haut.</p>
<h2>4. Écrire l'accompagnement</h2>
<ul><li><b>Piano</b> : main gauche sur la basse (fondamentale, octaves, basse qui marche), main droite en accords plaqués, arpèges ou rythme. Évite de doubler systématiquement la mélodie si la chorale la chante déjà.</li>
<li><b>Guitare</b> : rythmique (grattage, arpèges) ; les accords avec basse (G/B) permettent de suivre la ligne de basse.</li>
<li><b>Basse</b> : fondamentales sur les temps forts, notes de passage pour relier les accords, en accord avec le rythme de la batterie ou des percussions.</li>
<li><b>Instrument mélodique</b> (flûte, harmonica, violon) : introduction, réponses entre les phrases du chant, contre-chant, jamais en même temps que le texte important.</li></ul>
<h2>5. Construire le déroulé</h2>
${T(["Partie","Idée"],[
["Introduction","Les 2 à 4 dernières mesures du refrain, ou une idée instrumentale ; elle donne la tonalité et le tempo aux chanteurs."],
["Couplets et refrains","Ajouter progressivement des voix et des instruments (principe de la montée en puissance)."],
["Interlude","Quelques mesures instrumentales pour respirer entre deux parties."],
["Modulation","Montée d'un ton avant le dernier refrain, souvent préparée par le V7 de la nouvelle tonalité."],
["Fin (coda)","Cadence parfaite, éventuellement ralentie, ou reprise de l'introduction ; une cadence plagale pour un « Amen »."]])}
<h2>6. Écrire et vérifier la partition</h2>
<ul><li>Écris l'arrangement dans un logiciel (MuseScore ou autre) et écoute-le voix par voix, puis ensemble.</li>
<li>Chante chaque voix toi-même : si elle est difficile ou ennuyeuse, simplifie ou enrichis-la.</li>
<li>Vérifie les tessitures, les quintes et octaves parallèles, et la lisibilité (paroles sous chaque voix, nuances, tempo).</li>
<li>Prépare des fichiers audio par voix pour aider les choristes à apprendre.</li></ul>
<div class="box key"><h4>Droit d'auteur</h4><p>Arranger un chant protégé pour le diffuser, le publier ou l'enregistrer demande en principe l'autorisation des ayants droit (auteur, éditeur, société de gestion des droits). Les chants anciens du domaine public et tes propres compositions sont libres.</p></div>
<div class="box tip"><h4>Pour progresser</h4><p>Analyse des arrangements que tu aimes : écoute une voix à la fois, note les accords, repère les techniques de ce module. Puis réarrange un chant court chaque semaine.</p></div>
`}
];

const exam = `
<p class="lead">Ce cours n'est pas une certification officielle : le test final vérifie que tu maîtrises la théorie avant de te lancer dans tes propres harmonisations.</p>
<h2>Le test du site</h2>
<div class="grid">
<div class="card"><span class="stat">40</span><span class="t">questions</span><span class="d">Tirées au hasard dans tous les modules</span></div>
<div class="card"><span class="stat">60 min</span><span class="t">durée</span><span class="d">Garde une feuille de papier à musique sous la main</span></div>
<div class="card"><span class="stat">70 %</span><span class="t">seuil conseillé</span><span class="d">En dessous, relis les modules signalés</span></div>
</div>
<h2>Obtenir un diplôme reconnu</h2>
<p>Si tu veux faire valider ton niveau, plusieurs organismes proposent des examens de théorie musicale :</p>
${T(["Organisme","Examens","Remarque"],[
["ABRSM (Royaume-Uni)","Théorie, grades 1 à 8 ; les grades 1 à 5 se passent en ligne","Le grade 5 de théorie (ou un équivalent accepté) est requis pour passer les grades pratiques 6 à 8."],
["Trinity College London","Théorie, grades 1 à 8","Format en ligne ou sur papier selon le grade."],
["Conservatoires et écoles de musique","Cycles de formation musicale (solfège) et d'écriture","Solution naturelle en pays francophone."]])}
<p>Les règles changent : vérifie toujours les modalités et les tarifs sur le site officiel de l'organisme avant de t'inscrire.</p>
<h2>Plan de travail en 10 semaines</h2>
${T(["Semaine","Travail"],[["1","Module 1 : lire en clé de sol et de fa"],["2","Module 2 : rythmes, frapper et compter"],["3","Module 3 : construire toutes les gammes majeures"],["4","Module 4 : intervalles, à l'écrit et à l'oreille"],["5","Module 5 : mineur et armures"],["6","Module 6 : accords sur tous les degrés"],["7","Module 7 : cadences et grilles"],["8","Module 8 : harmoniser trois mélodies courtes"],["9","Module 9 : écrire à quatre voix"],["10","Module 10 : arranger un chant complet"]])}
`;

CERTS.push({
  id:"musique", title:"Théorie musicale et harmonie pas à pas", org:"Cours Georgi Learning · Musique",
  intro:"Un cours pour partir des notes et du rythme et arriver à harmoniser un chant à quatre voix puis à l'arranger pour une chorale et des instruments. Chaque module explique une notion avec des exemples, puis propose des exercices corrigés.",
  examMinutes:60, examQuestions:40, passMark:70,
  modules, exam, pages:[], questions:[]
});
})();
