# 📧 Configuration EmailJS - Guide Rapide

Guide pour configurer EmailJS et recevoir les messages du formulaire dans votre Outlook.

---

## 🎯 Objectif

Quand quelqu'un remplit le formulaire sur votre site, vous recevez l'email dans votre Outlook via **contact@zietabus.com**.

**Temps** : 10 minutes

---

## 📋 Étape 1 : Créer un compte EmailJS

1. Allez sur [emailjs.com](https://www.emailjs.com/)
2. Cliquez sur **"Sign Up"** (gratuit)
3. Créez un compte avec votre email
4. Confirmez votre email

**Plan gratuit** : 200 emails/mois

---

## 📋 Étape 2 : Connecter votre email

1. Dans EmailJS, allez dans **"Email Services"**
2. Cliquez sur **"Add New Service"**
3. Choisissez **"Gmail"** (ou Outlook si vous préférez)
4. Cliquez sur **"Connect Account"**
5. Autorisez EmailJS à accéder à votre compte
6. Donnez un nom au service : `Zietabus`
7. **Notez le Service ID** (ex: `service_abc123`)

---

## 📋 Étape 3 : Créer un template d'email

1. Allez dans **"Email Templates"**
2. Cliquez sur **"Create New Template"**
3. Configurez le template :

### Subject (Objet) :
```
Nouveau message de {{from_name}} - Zietabus
```

### Content (Corps de l'email) :
```
Vous avez reçu un nouveau message depuis zietabus.com

Nom : {{from_name}}
Email : {{from_email}}

Message :
{{message}}

---
Envoyé depuis le formulaire de contact de zietabus.com
```

### Settings (Paramètres) :
- **From Name** : Zietabus Contact
- **From Email** : Votre email Gmail
- **To Email** : `contact@zietabus.com` (votre email qui redirige vers Outlook)

4. Cliquez sur **"Save"**
5. **Notez le Template ID** (ex: `template_xyz789`)

---

## 📋 Étape 4 : Obtenir la Public Key

1. Allez dans **"Account"** > **"General"**
2. Trouvez votre **Public Key**
3. **Copiez-la** (ex: `abcdefghijklmnop`)

---

## 📋 Étape 5 : Configurer les variables d'environnement

### 5.1 - Créer le fichier .env

Dans votre projet, créez un fichier `.env` :

```bash
copy .env.example .env
```

### 5.2 - Remplir les clés

Ouvrez `.env` et remplissez avec vos clés :

```env
VITE_EMAILJS_SERVICE_ID=service_abc123
VITE_EMAILJS_TEMPLATE_ID=template_xyz789
VITE_EMAILJS_PUBLIC_KEY=abcdefghijklmnop
```

⚠️ **Important** : Remplacez par VOS vraies clés !

---

## 📋 Étape 6 : Installer et tester

### 6.1 - Installer les dépendances

```bash
npm install
```

### 6.2 - Lancer le serveur

```bash
npm run dev
```

### 6.3 - Tester le formulaire

1. Ouvrez `http://localhost:5173`
2. Cliquez sur le bouton **contact@zietabus.com**
3. Remplissez le formulaire
4. Cliquez sur **"Envoyer"**
5. Vous devriez voir "Message envoyé avec succès !"
6. Vérifiez votre **Outlook** (via contact@zietabus.com)

---

## 🔄 Comment ça marche ?

```
Visiteur remplit le formulaire
         ↓
    EmailJS envoie l'email
         ↓
Email arrive à contact@zietabus.com
         ↓
ImprovMX redirige vers votre Outlook
         ↓
Vous recevez l'email dans Outlook !
```

---

## 📊 Récapitulatif des clés

Vous avez besoin de **3 clés** :

| Clé | Où la trouver | Exemple |
|-----|---------------|---------|
| Service ID | Email Services > Votre service | `service_abc123` |
| Template ID | Email Templates > Votre template | `template_xyz789` |
| Public Key | Account > General | `abcdefghijklmnop` |

---

## ✅ Checklist

- [ ] Compte EmailJS créé
- [ ] Service email connecté (Gmail)
- [ ] Template créé et configuré
- [ ] Service ID copié
- [ ] Template ID copié
- [ ] Public Key copiée
- [ ] Fichier `.env` créé
- [ ] Clés remplies dans `.env`
- [ ] `npm install` exécuté
- [ ] Formulaire testé en local
- [ ] Email reçu dans Outlook

---

## 🆘 Dépannage

### Le formulaire affiche "Erreur lors de l'envoi"

1. Vérifiez que le fichier `.env` existe
2. Vérifiez que les clés sont correctes (pas d'espaces)
3. Redémarrez le serveur : `Ctrl+C` puis `npm run dev`
4. Ouvrez la console du navigateur (F12) pour voir l'erreur

### Les emails n'arrivent pas

1. Vérifiez vos spams dans Outlook
2. Vérifiez le "To Email" dans le template EmailJS
3. Vérifiez que ImprovMX fonctionne (envoyez un email test direct)
4. Vérifiez votre quota EmailJS (200/mois gratuit)

### "Cannot find module '@emailjs/browser'"

```bash
npm install @emailjs/browser
```

---

## 💡 Astuces

### Personnaliser le template

Vous pouvez ajouter plus de champs dans le template :

```
Nom : {{from_name}}
Email : {{from_email}}
Téléphone : {{phone}}
Entreprise : {{company}}
Message : {{message}}
```

Puis ajoutez les champs dans le formulaire React.

### Limiter les spams

Dans EmailJS, allez dans **"Security"** et :
- Activez **reCAPTCHA** (recommandé)
- Limitez les domaines autorisés à `zietabus.com`

---

## 📞 Support

- **EmailJS** : [Documentation](https://www.emailjs.com/docs/)
- **ImprovMX** : [Documentation](https://improvmx.com/guides/)

---

**Temps total** : 10 minutes

**Coût** : 100% GRATUIT (200 emails/mois) ! 🎉

© 2025 Zietabus by Zietaplus
