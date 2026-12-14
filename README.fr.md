# Boussole à vibrations v0.1 · Vibration Compass

[Read in English](README.md)

**Savoir où mesurer ensuite quand une surface vibre.** Trois capteurs de contact câblés comparent les instants d’arrivée d’une vibration. L’analyseur indique la première arrivée si les mesures le permettent, ou affiche **indéterminé**. Il ne localise pas la source et n’identifie personne.

Projet de matériel libre de **[The Rebel Marketer](https://therebelmarketer.jlkreiss.com)**, développé par le **TRM Open Hardware Studio** avec l’aide de l’IA. Nous publions les plans modifiables et distinguons les mesures réelles de la conception.

**État : banc non prototypé.** Le schéma a passé le contrôle électrique de KiCad et l’analyseur a réussi 14 tests synthétiques. Aucun circuit monté, aucune mesure physique, aucun usage en bâtiment validé.

## Essayer en une minute

1. [Télécharger l’analyseur autonome](https://raw.githubusercontent.com/jlkreiss/vibration-compass/main/tools/analyzer/Boussole-analyseur-hors-ligne.html), l’enregistrer en HTML et ouvrir la copie locale. Rien à installer ni à téléverser.
2. Choisir un exemple synthétique et cliquer sur **Charger l’exemple**, puis **Analyser**. Essayer le cas où C vibre le plus fort mais A reçoit le choc en premier.
3. En atelier, importer un CSV d’un seul événement, colonnes `time_s,A,B,C`. Lire le [guide de l’analyseur](tools/analyzer/GUIDE-fr.md) avant de renseigner la précision temporelle et la pleine échelle.

**Fichiers :** [Présentation](RELEASE.md) · [Schéma KiCad modifiable](Vibration-Compass-Front-End.kicad_sch) · [Schéma PDF](Vibration-Compass-Front-End.pdf) · [Nomenclature](BOM.csv) · [Sources et tests de l’analyseur](tools/analyzer/).

L’interface USB externe est un équipement de référence et ne fait pas partie du matériel ouvert TRM. Le fichier XML décrit les connexions. Ouvrir le schéma avec KiCad 10 ; aucun routage de carte n’est disponible.

## Contribuer un résultat de banc

La première contribution utile est une **mesure sur une seule voie** : fixation, entrée de référence, gain, bruit et début de saturation. Ensuite, l’essai sur trois voies comparera la première arrivée mesurée à la règle « suivre le signal le plus fort ». Prévoir une autre surface qui vibre davantage et un cas indéterminé.

Dans un [ticket GitHub](https://github.com/jlkreiss/vibration-compass/issues), préciser la révision, la fixation, la fréquence d’échantillonnage, l’incertitude temporelle et le résultat. Un compte rendu sans signaux bruts est bienvenu. Partager uniquement des enregistrements autorisés ; aucun nom, adresse ou conversation privée ne sont nécessaires. Ce banc non testé n’est ni un instrument de diagnostic ni de sécurité.

## Câblage et limites

Placer les trois circuits près de l’interface pour éviter de longues liaisons de sortie à haute impédance. Entrées J impaires : broche 1 à l’électrode piézo, broche 2 au retour ; sorties J paires : broche 1 à la pointe TS 6,35 mm, broche 2 au corps. Garder trois voies A/B/C distinctes. Sur l’interface de référence, choisir INST et non LINE/XLR, couper l’alimentation fantôme, égaliser les réglages, partir du gain minimal et utiliser un seul flux multicanal à 48 kHz. Aucun raccordement au secteur, au câblage du bâtiment ou à un appareil sous pression ou sous tension. Isoler l’électrode en laiton et l’électronique si la surface est conductrice.

Avec une entrée d’interface de 1 MΩ, le diviseur nominal à faible signal vaut (100 kΩ ∥ 1 MΩ)/(1 MΩ + (100 kΩ ∥ 1 MΩ)) = 0,0833 V/V, soit −21,58 dB, sans considérer les fuites des diodes, la capacité des câbles ni la réponse en fréquence. Les diodes ne garantissent pas un niveau de protection. Contrôler à l’oscilloscope les signaux faibles non saturés et les transitoires sur charge fictive de 1 MΩ avant connexion. Rester bien en dessous de la saturation ; si de petits chocs dépassent cette marge, arrêter et revoir le circuit, pas seulement le gain. C’est un banc de faisabilité pour petits chocs, pas un instrument basse fréquence étalonné. Décalages entre voies, bande passante, sensibilité, comportement des diodes et charge des capteurs restent à mesurer.

## Contrôles sur banc

1. Vérifier les retours communs, le sens des diodes et la continuité pointe/corps. Mesurer les fuites et la saturation sur charge fictive avec une source basse tension sûre, avant de connecter l’instrument.
2. Appliquer une petite référence commune aux voies et noter décalage, gain et phase avant de fixer les seuils. Vérifier que le pilote expose trois entrées synchronisées distinctes, pas un mixage stéréo.
3. Fixer les capteurs de la même façon et les permuter pour repérer les effets du couplage ou de l’instrument. Employer un banc contrôlé et masquer le point du choc à la personne qui lit l’instrument. Répéter après remontage et conserver les erreurs et abstentions. Une première arrivée reste ambiguë si elle ne se répète pas au-delà des incertitudes de couplage et des voies.

## Références
- Interface externe : https://www.behringer.com/en/products/0805-AAT
- Sélection des piézos Murata : https://www.murata.com/-/media/webrenewal/support/faqs/products/sound/sounder/char/sc0002/p37e.ashx?la=en-gb#page=7
- BAT46RL : https://www.st.com/en/diodes-and-rectifiers/bat46rl.html

## Licences
Copyright 2026 The Rebel Marketer (TRM Open Hardware Studio).

- Sources matérielles (schéma KiCad, liste des connexions, schéma PDF et `BOM.csv`) : [CERN-OHL-S-2.0](LICENSE-CERN-OHL-S-2.0.txt), fortement réciproque. Sources : https://github.com/jlkreiss/vibration-compass
- Textes et documentation originaux : [CC BY-SA 4.0](LICENSE-CC-BY-SA-4.0.txt), attribution au TRM Open Hardware Studio et même licence pour les adaptations distribuées.
- Code de l’analyseur hors ligne : [MIT](tools/analyzer/LICENSE-MIT.txt), sans changement des licences du matériel ou des textes.
- Les composants tiers, l’interface USB externe et les éventuels symboles amont de KiCad gardent leurs conditions respectives.
