# REPONSES.md

## 6.1 : ReferenceField génère quel appel HTTP pour résoudre le manager ?

`ReferenceField` utilise généralement la méthode `getMany()` du Data Provider pour récupérer les employés référencés. Avec `json-server`, cela génère une requête de type :

```http
GET /employees?id=1&id=2&id=3
```

afin de récupérer tous les managers nécessaires en une seule requête et d'optimiser les performances.

---

## 6.2 : Que se passe-t-il visuellement si managerId ne correspond à aucun employé ?

Si `managerId` ne correspond à aucun employé existant, aucun nom de manager n'est affiché dans le champ. La page continue de fonctionner normalement, mais la référence apparaît vide car aucune donnée associée n'a été trouvée.

---

## 7.1 : Quelle méthode HTTP est émise lors de la soumission de InternCreate ? Vers quel endpoint ?

Lors de la soumission du formulaire `InternCreate`, React-Admin envoie une requête HTTP POST vers la ressource :

```http
POST /interns
```

Cette requête contient les données du nouveau stagiaire à créer.

---

## 7.2 : Quel hook utilisez-vous pour la validation conditionnelle de remuneration, et pourquoi ?

La validation conditionnelle de `remuneration` utilise le hook `useWatch` de `react-hook-form`. Ce hook permet de surveiller en temps réel la valeur du champ `isRemunerate` afin de rendre le champ `remuneration` obligatoire uniquement lorsque la case correspondante est cochée.

---

## 8.1 : Quelle est la différence entre useGetOne et ReferenceField ? Quand préférer l'un ou l'autre ?

`ReferenceField` est un composant haut niveau qui récupère et affiche automatiquement une ressource liée. Il est adapté aux affichages simples de relations entre ressources.

`useGetOne` est un hook bas niveau qui permet de charger un enregistrement unique tout en contrôlant explicitement les états de chargement, d'erreur et de succès. Il est préférable lorsqu'un composant personnalisé doit gérer sa propre logique d'affichage ou effectuer des traitements spécifiques sur les données récupérées.

---

## 8.2 : Que se passe-t-il si useGetOne reçoit id: undefined sans l'option enabled ? Comment ce paramètre résout-il le problème ?

Si `useGetOne` reçoit `id: undefined` sans l'option `enabled`, React-Admin tente malgré tout d'exécuter la requête, ce qui peut provoquer une erreur ou une requête invalide vers l'API.

L'option :

```tsx
enabled: !!managerId
```

empêche l'exécution de la requête tant que l'identifiant n'est pas disponible, évitant ainsi les appels inutiles et les erreurs.

---

## 9.1 : Différence entre useGetList et ReferenceManyField ? Dans quel cas useGetList est-il indispensable ?

`ReferenceManyField` est un composant prêt à l'emploi permettant d'afficher automatiquement les enregistrements liés à une ressource.

`useGetList` est un hook offrant un contrôle total sur les paramètres de récupération des données : filtres, pagination, tri, statistiques ou logique métier personnalisée.

`useGetList` devient indispensable lorsqu'il faut effectuer des calculs, récupérer uniquement certains résultats, afficher des statistiques ou construire un composant personnalisé qui dépasse les possibilités de `ReferenceManyField`.

---

## 9.2 : Comment optimiser la requête de DepartmentStats pour ne récupérer que le total sans charger tous les employés ?

Pour optimiser `DepartmentStats`, il suffit de récupérer uniquement le total sans charger toute la liste des employés :

```tsx
useGetList("employees", {
    filter: {
        department,
        active: true,
    },
    pagination: {
        page: 1,
        perPage: 1,
    },
});
```

Ainsi, React-Admin récupère la valeur `total` tout en limitant fortement le volume de données transférées.

---

## 10.1 : Quelle méthode HTTP useUpdate utilise-t-il par défaut ? Comment forcer PATCH au lieu de PUT ?

Par défaut, `useUpdate` utilise la méthode HTTP PUT pour mettre à jour un enregistrement.

Pour utiliser PATCH à la place, il faut adapter l'implémentation de la méthode `update()` dans le Data Provider afin qu'elle envoie une requête PATCH plutôt qu'une requête PUT.

---

## 10.2 : Pourquoi previousData est-il nécessaire ? Que se passe-t-il si on l'omet ?

`previousData` contient l'état complet de l'enregistrement avant modification. Il permet à React-Admin de gérer correctement les mises à jour optimistes, les comparaisons de données et les retours arrière en cas d'échec de la requête.

Sans `previousData`, certaines fonctionnalités d'optimisation ou de rollback peuvent ne pas fonctionner correctement et certains Data Providers peuvent rencontrer des problèmes lors de la mise à jour.

---

## 11.1 : Quelle différence entre utiliser useCreate dans un composant custom et utiliser le composant Create de React-Admin ?

Le composant `Create` fournit une page complète de création avec formulaire, validation, notifications et redirection automatiques.

Le hook `useCreate` est une API bas niveau permettant de créer un enregistrement depuis n'importe quel composant personnalisé, par exemple une modale, un bouton rapide ou un assistant de saisie.

`useCreate` offre davantage de flexibilité tandis que `Create` simplifie la mise en œuvre d'un formulaire standard.

---

## 11.2 : Comment gérez-vous le rechargement de la liste après une création réussie via useCreate ?

Après une création réussie avec `useCreate`, la liste peut être actualisée grâce au hook `useRefresh()` dans le callback `onSuccess`.

Cela force React-Admin à recharger les données affichées et permet d'afficher immédiatement le nouveau stagiaire dans la liste.

---

## 12.1 : Les 4 appels useGetList se font-ils en parallèle ou en séquence ? Justifiez.

Les quatre appels `useGetList` du Dashboard s'exécutent en parallèle. Chaque hook crée sa propre requête via React Query dès le rendu du composant. Comme aucune requête ne dépend des résultats d'une autre, elles sont envoyées simultanément afin de réduire le temps de chargement global du Dashboard.

---

## 12.2 : Pourquoi perPage: 1 est préférable à perPage: 100 ici ?

L'objectif du Dashboard est uniquement d'obtenir le nombre total d'enregistrements. Utiliser :

```tsx
perPage: 1
```

permet donc de récupérer le total tout en transférant un minimum de données.

Avec :

```tsx
perPage: 100
```

l'application téléchargerait inutilement jusqu'à 100 enregistrements alors qu'un seul suffit pour obtenir la valeur du total, ce qui dégrade les performances et augmente la consommation de bande passante.