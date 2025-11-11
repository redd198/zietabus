# 🚌 Zietabus - Site en construction

Page "En construction" pour Zietabus by Zietaplus.

## 🚀 Installation

```bash
npm install
npm run dev
```

Le site sera accessible sur `http://localhost:5173`

## 📧 Configuration Email

### 1. ImprovMX (Redirection email)
Pour recevoir les emails à **contact@zietabus.com** dans votre **Outlook** :

👉 **Guide complet** : [CONFIGURATION_EMAIL.md](CONFIGURATION_EMAIL.md)

**Temps** : 15 minutes

### 2. EmailJS (Formulaire de contact)
Pour que le formulaire du site envoie les emails :

👉 **Guide complet** : [CONFIGURATION_EMAILJS.md](CONFIGURATION_EMAILJS.md)

**Résumé rapide** :
1. Créer un compte EmailJS (gratuit)
2. Connecter votre Gmail
3. Créer un template
4. Copier les 3 clés dans `.env`

**Temps** : 10 minutes

## 📦 Build pour production

```bash
npm run build
```

Le dossier `dist/` sera prêt à être déployé.

## 🎨 Personnalisation

- **Logo** : Remplacez `public/LOGO.png`
- **Couleurs** : Modifiez `tailwind.config.cjs`
- **Texte** : Éditez `src/components/ZietabusLanding.jsx`
- **Email** : Changez `contact@zietabus.com` dans le code

---

© 2025 Zietabus by Zietaplus
