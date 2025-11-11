# 📧 Configuration Email - contact@zietabus.com → Outlook

Guide simple pour recevoir les emails de **contact@zietabus.com** dans votre **Outlook**.

---

## 🎯 Objectif

Quand quelqu'un envoie un email à `contact@zietabus.com`, vous le recevez automatiquement dans votre Outlook.

**Solution** : ImprovMX (gratuit)

---

## 📋 Étape 1 : Créer un compte ImprovMX

1. Allez sur [improvmx.com](https://improvmx.com/)
2. Cliquez sur **"Get Started Free"**
3. Créez un compte (gratuit, pas de carte bancaire)
4. Confirmez votre email

**Plan gratuit** : 10 alias emails, illimité en réception

---

## 📋 Étape 2 : Ajouter votre domaine

1. Dans ImprovMX, cliquez sur **"Add Domain"**
2. Entrez : `zietabus.com`
3. Cliquez sur **"Add Domain"**

ImprovMX vous donne maintenant les enregistrements DNS à configurer.

---

## 📋 Étape 3 : Configurer les DNS

Vous devez ajouter des enregistrements DNS chez votre hébergeur (Hostinger, OVH, etc.).

### Si vous utilisez **Hostinger** :

1. Connectez-vous à [Hostinger](https://hpanel.hostinger.com/)
2. Allez dans votre domaine `zietabus.com`
3. Cliquez sur **"DNS / Name Servers"** ou **"Zone DNS"**
4. Ajoutez ces 3 enregistrements :

#### Enregistrement MX 1
```
Type: MX
Nom: @ (ou laissez vide)
Valeur: mx1.improvmx.com
Priorité: 10
TTL: 3600 (ou 1 heure)
```

#### Enregistrement MX 2
```
Type: MX
Nom: @ (ou laissez vide)
Valeur: mx2.improvmx.com
Priorité: 20
TTL: 3600 (ou 1 heure)
```

#### Enregistrement TXT (SPF)
```
Type: TXT
Nom: @ (ou laissez vide)
Valeur: v=spf1 include:spf.improvmx.com ~all
TTL: 3600 (ou 1 heure)
```

5. **Sauvegardez** les modifications

⚠️ **Important** : Si vous avez déjà des enregistrements MX (pour un autre service email), supprimez-les d'abord.

---

## 📋 Étape 4 : Créer l'alias email

1. Retournez sur ImprovMX
2. Dans votre domaine `zietabus.com`, cliquez sur **"Add Alias"**
3. Configurez :
   - **Alias** : `contact`
   - **Forward to** : `votre-email@outlook.com` (votre adresse Outlook)
4. Cliquez sur **"Create Alias"**

Vous pouvez aussi utiliser `*` (étoile) pour rediriger TOUS les emails vers votre Outlook.

---

## 📋 Étape 5 : Vérifier la configuration

1. **Attendez 10-30 minutes** (propagation DNS)
2. Dans ImprovMX, cliquez sur **"Check DNS"**
3. Tous les enregistrements doivent être **✅ verts**

Si ce n'est pas le cas :
- Attendez encore (jusqu'à 24-48h maximum)
- Vérifiez que vous avez bien mis `@` comme nom
- Vérifiez qu'il n'y a pas d'anciens enregistrements MX

---

## 📋 Étape 6 : Tester

1. Depuis un autre email (Gmail, etc.), envoyez un email à : `contact@zietabus.com`
2. Vérifiez votre **Outlook**
3. L'email devrait arriver dans quelques secondes ! 🎉

⚠️ **Vérifiez aussi vos spams** la première fois.

---

## 📊 Récapitulatif des enregistrements DNS

| Type | Nom | Valeur | Priorité | TTL |
|------|-----|--------|----------|-----|
| MX | @ | mx1.improvmx.com | 10 | 3600 |
| MX | @ | mx2.improvmx.com | 20 | 3600 |
| TXT | @ | v=spf1 include:spf.improvmx.com ~all | - | 3600 |

---

## ✅ Avantages

- ✅ **Gratuit** (10 alias)
- ✅ **Illimité** en réception
- ✅ **Instantané** (pas de délai)
- ✅ **Fiable** (99.9% uptime)
- ✅ **Simple** (pas de configuration compliquée)

---

## ❓ FAQ

### Puis-je ENVOYER des emails depuis contact@zietabus.com ?

**Non**, ImprovMX ne fait que la **redirection** (réception). Pour envoyer :

**Option 1** : Répondez depuis votre Outlook (l'email verra votre adresse Outlook)

**Option 2** : Configurez un alias dans Outlook :
1. Outlook > Paramètres > Afficher tous les paramètres
2. Courrier > Composer et répondre
3. Ajoutez `contact@zietabus.com` comme alias

**Option 3** : Utilisez le SMTP de votre hébergeur (plus complexe)

### Combien d'emails puis-je recevoir ?

**Illimité** ! Le plan gratuit limite seulement le nombre d'alias (10), pas le nombre d'emails reçus.

### Puis-je avoir plusieurs alias ?

Oui ! Vous pouvez créer :
- `contact@zietabus.com`
- `info@zietabus.com`
- `support@zietabus.com`
- etc. (jusqu'à 10 gratuits)

### Les emails sont-ils sécurisés ?

Oui, ImprovMX utilise le cryptage TLS. Vos emails sont sécurisés.

---

## 🆘 Dépannage

### Les emails n'arrivent pas

1. **Vérifiez vos spams** dans Outlook
2. **Attendez** la propagation DNS (jusqu'à 48h)
3. **Vérifiez** les DNS dans ImprovMX (Check DNS)
4. **Testez** avec : `dig zietabus.com MX` (dans un terminal)

### "Domain not verified" dans ImprovMX

Les enregistrements DNS ne sont pas encore propagés. Attendez et cliquez sur "Check DNS" régulièrement.

### J'ai déjà un service email

Vous devez choisir : soit ImprovMX, soit votre service actuel. Vous ne pouvez pas avoir les deux en même temps (conflit MX).

---

## 📞 Support

- **ImprovMX** : [Documentation](https://improvmx.com/guides/)
- **Hostinger** : [Support DNS](https://support.hostinger.com/)

---

**Temps total** : 15 minutes + propagation DNS (10min-24h)

**Coût** : 100% GRATUIT ! 🎉

© 2025 Zietabus by Zietaplus
