# Rituel visage

Application autonome (un seul fichier, `index.html`), indépendante du site Raisup : rituels guidés matin et soir, massage du visage, stomach vacuum, programme express pour les sillons nasogéniens, muscu de 10, 30 ou 60 minutes, calendrier mensuel.

- Les gestes sont décrits dans `EX`, les rituels (ordre et composition) dans `RI`.
- Les séances de muscu sont décrites dans `SE` (celles avec haltères finissent par `1`), leur ordre dans `SEQ` (haltères, à la suite de la dernière faite) et `ROT` (sans matériel, par jour). `plan()` compose la séance ; les séries avec charge sont notées dans `days[date].sets`.
- Le suivi est gardé dans le navigateur (`localStorage`) et, lorsque la page est ouverte sur claude.ai, dans le compte de la personne.
- L'onglet Suivi (`suivi()`) range les photos datées avec `assets`, garde photos, mesures et analyses dans la base privée (`ph-`, `me-`, `ia-`) et demande les notes à Claude avec `sample`. Les poses sont décrites dans `PO`.
