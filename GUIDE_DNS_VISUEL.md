# 📸 Guide Visuel - Configuration DNS pour Zietabus

Guide pas à pas avec explications visuelles pour configurer les DNS.

---

## 🎯 Ce que vous allez faire

Ajouter **3 enregistrements DNS** pour que les emails envoyés à `contact@zietabus.com` arrivent dans votre Outlook.

**Temps** : 10 minutes  
**Difficulté** : ⭐⭐☆☆☆ (Facile)

---

## 📍 Étape 1 : Trouver la gestion DNS

### Chez Hostinger :

1. Allez sur [hpanel.hostinger.com](https://hpanel.hostinger.com/)
2. Connectez-vous
3. Cliquez sur votre domaine **zietabus.com**
4. Cherchez dans le menu :
   ```
   🔍 DNS / Name Servers
   🔍 Zone DNS
   🔍 Advanced > DNS Zone Editor
   ```

### Chez OVH :

1. Allez sur [ovh.com](https://www.ovh.com/)
2. Connectez-vous
3. Allez dans **"Web Cloud"** > **"Noms de domaine"**
4. Cliquez sur **zietabus.com**
5. Onglet **"Zone DNS"**

### Chez Ionos :

1. Allez sur [ionos.fr](https://www.ionos.fr/)
2. Connectez-vous
3. Allez dans **"Domaines & SSL"**
4. Cliquez sur **zietabus.com**
5. Cliquez sur **"DNS"**

---

## 📍 Étape 2 : Supprimer les anciens enregistrements MX (si existants)

⚠️ **Important** : Si vous voyez déjà des enregistrements MX, supprimez-les d'abord.

**Exemple d'enregistrements à supprimer** :
```
MX    @    mail.zietabus.com    10
MX    @    mx.hostinger.com     10
```

**Comment supprimer** :
- Cliquez sur l'icône **🗑️ Poubelle** ou **❌ Supprimer** à côté de l'enregistrement
- Confirmez la suppression

---

## 📍 Étape 3 : Ajouter le premier enregistrement MX

Cliquez sur **"Ajouter un enregistrement"** ou **"Add Record"**

### Formulaire à remplir :

```
┌─────────────────────────────────────────────────────┐
│                                                     │
│  Type d'enregistrement : [MX ▼]                     │
│                                                     │
│  Nom / Host / Name :     [@    ]                    │
│                          (ou laissez vide)          │
│                                                     │
│  Valeur / Value / Points to :                       │
│  [mx1.improvmx.com                              ]   │
│                                                     │
│  Priorité / Priority :   [10   ]                    │
│                                                     │
│  TTL :                   [3600 ▼]                   │
│                          (ou 1 heure)               │
│                                                     │
│              [Annuler]  [Enregistrer]               │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Cliquez sur "Enregistrer"**

---

## 📍 Étape 4 : Ajouter le deuxième enregistrement MX

Répétez l'opération avec ces valeurs :

```
┌─────────────────────────────────────────────────────┐
│                                                     │
│  Type d'enregistrement : [MX ▼]                     │
│                                                     │
│  Nom / Host / Name :     [@    ]                    │
│                                                     │
│  Valeur / Value :                                   │
│  [mx2.improvmx.com                              ]   │
│                                                     │
│  Priorité / Priority :   [20   ]  ⬅️ Différent !    │
│                                                     │
│  TTL :                   [3600 ▼]                   │
│                                                     │
│              [Annuler]  [Enregistrer]               │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Cliquez sur "Enregistrer"**

---

## 📍 Étape 5 : Ajouter l'enregistrement SPF (TXT)

Cliquez à nouveau sur **"Ajouter un enregistrement"**

```
┌─────────────────────────────────────────────────────┐
│                                                     │
│  Type d'enregistrement : [TXT ▼]                    │
│                                                     │
│  Nom / Host / Name :     [@    ]                    │
│                                                     │
│  Valeur / Value / TXT Value :                       │
│  [v=spf1 include:spf.improvmx.com ~all         ]   │
│                                                     │
│  TTL :                   [3600 ▼]                   │
│                                                     │
│              [Annuler]  [Enregistrer]               │
│                                                     │
└─────────────────────────────────────────────────────┘
```

⚠️ **Attention** : Copiez-collez exactement :
```
v=spf1 include:spf.improvmx.com ~all
```

**Cliquez sur "Enregistrer"**

---

## 📍 Étape 6 : Vérifier vos enregistrements

Après avoir tout ajouté, votre zone DNS devrait ressembler à ça :

```
┌────────────────────────────────────────────────────────────────┐
│ Type    Nom    Valeur                           Priorité   TTL │
├────────────────────────────────────────────────────────────────┤
│ A       @      185.199.108.153                  -          3600│
│ MX      @      mx1.improvmx.com                 10         3600│ ✅
│ MX      @      mx2.improvmx.com                 20         3600│ ✅
│ TXT     @      v=spf1 include:spf.improvmx...   -          3600│ ✅
│ CNAME   www    zietabus.com                     -          3600│
└────────────────────────────────────────────────────────────────┘
```

Les 3 lignes avec ✅ sont celles que vous venez d'ajouter.

---

## 📍 Étape 7 : Attendre la propagation

⏰ **Temps d'attente** : 10 minutes à 24 heures

Les DNS mettent du temps à se propager sur Internet. C'est normal !

**Généralement** :
- Hostinger : 10-30 minutes
- OVH : 1-2 heures
- Autres : jusqu'à 24 heures

---

## 📍 Étape 8 : Vérifier dans ImprovMX

1. Retournez sur [improvmx.com](https://improvmx.com/)
2. Allez dans votre domaine **zietabus.com**
3. Cliquez sur **"Check DNS"**

Vous devriez voir :

```
✅ MX Record 1 (mx1.improvmx.com) - Configured correctly
✅ MX Record 2 (mx2.improvmx.com) - Configured correctly
✅ SPF Record - Configured correctly
```

Si vous voyez des ❌ rouges, attendez encore un peu et re-cliquez sur "Check DNS".

---

## 🎯 Récapitulatif des valeurs exactes

### Enregistrement MX 1
```
Type:      MX
Nom:       @
Valeur:    mx1.improvmx.com
Priorité:  10
TTL:       3600
```

### Enregistrement MX 2
```
Type:      MX
Nom:       @
Valeur:    mx2.improvmx.com
Priorité:  20
TTL:       3600
```

### Enregistrement TXT (SPF)
```
Type:      TXT
Nom:       @
Valeur:    v=spf1 include:spf.improvmx.com ~all
TTL:       3600
```

---

## ❓ Questions fréquentes

### Que signifie "@" dans le champ Nom ?

`@` signifie "le domaine racine", c'est-à-dire `zietabus.com` lui-même.

Certains hébergeurs demandent de :
- Laisser le champ vide
- Mettre `@`
- Mettre `zietabus.com`

**Essayez dans cet ordre** si l'un ne fonctionne pas.

### Que signifie TTL ?

**TTL** = Time To Live = Durée de vie du cache DNS

`3600` = 1 heure = Le temps avant que les changements se propagent

Vous pouvez aussi choisir :
- `300` = 5 minutes (plus rapide)
- `3600` = 1 heure (recommandé)
- `86400` = 24 heures (plus lent)

### Que signifie la priorité ?

La **priorité** indique quel serveur essayer en premier.

- `10` = Priorité haute (essayer mx1 en premier)
- `20` = Priorité basse (essayer mx2 si mx1 ne répond pas)

Plus le chiffre est **petit**, plus la priorité est **haute**.

### J'ai déjà des enregistrements MX, que faire ?

Vous devez **choisir** :
- Soit garder vos anciens MX (votre ancien service email)
- Soit les supprimer et mettre ImprovMX

Vous **ne pouvez pas avoir les deux** en même temps.

### Puis-je tester avant que les DNS se propagent ?

Non, vous devez attendre la propagation. Mais vous pouvez vérifier avec :

```bash
# Dans un terminal (Windows PowerShell)
nslookup -type=MX zietabus.com
```

Vous devriez voir :
```
zietabus.com    MX preference = 10, mail exchanger = mx1.improvmx.com
zietabus.com    MX preference = 20, mail exchanger = mx2.improvmx.com
```

---

## 🆘 Aide par hébergeur

### Hostinger
- [Guide DNS Hostinger](https://support.hostinger.com/fr/articles/1583227-comment-modifier-les-enregistrements-dns)
- Support : Chat en ligne 24/7

### OVH
- [Guide DNS OVH](https://docs.ovh.com/fr/domains/editer-ma-zone-dns/)
- Support : Ticket

### Ionos
- [Guide DNS Ionos](https://www.ionos.fr/assistance/domaines/configurer-les-enregistrements-dns/)
- Support : Téléphone

---

## ✅ Checklist finale

- [ ] Connecté à mon hébergeur
- [ ] Trouvé la gestion DNS
- [ ] Supprimé les anciens MX (si existants)
- [ ] Ajouté MX 1 (mx1.improvmx.com, priorité 10)
- [ ] Ajouté MX 2 (mx2.improvmx.com, priorité 20)
- [ ] Ajouté TXT SPF (v=spf1 include:spf.improvmx.com ~all)
- [ ] Sauvegardé les modifications
- [ ] Attendu 10-30 minutes
- [ ] Vérifié dans ImprovMX (Check DNS)
- [ ] Tous les enregistrements sont ✅ verts

---

**Vous êtes bloqué ?** Envoyez-moi une capture d'écran de votre zone DNS et je vous aide ! 📸

© 2025 Zietabus by Zietaplus
