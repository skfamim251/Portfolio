# Shaik Famim Portfolio

This is a personal portfolio website built with **React + Vite + Tailwind + Framer Motion**.

## 🚀 Features
- Animated landing page
- Services (Web Dev + AI Agents)
- About page
- Contact form powered by EmailJS

## 🛠 Setup
```bash
npm install
npm run dev
```

## 📧 Contact Form Setup
1. Create a free account at [EmailJS](https://www.emailjs.com/)
2. Get your **Service ID, Template ID, Public Key**
3. Replace them in `Contact.jsx`

## 🌍 Deployment
- **Vercel**: Import repo → Deploy
- **Netlify**: New site from Git → Build command `npm run build` → Publish directory `dist`
- **GitHub Pages**: Add `"homepage": "https://<username>.github.io/<repo>"` in `package.json`, then:
```bash
npm run build
git add dist -f
git commit -m "deploy"
git subtree push --prefix dist origin gh-pages
```

---
Made by Shaik Famim 🚀
