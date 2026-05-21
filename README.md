# 😈 Level Devil

Jeu de plateforme troll — 10 niveaux de trahison.

## Stack
- **Phaser 3** + **TypeScript** + **Vite**
- **Docker** + **Nginx** pour la production
- Compatible **Dokploy**

---

## 🚀 Lancement local

```bash
npm install
npm run dev
# → http://localhost:3000
```

## 🏗️ Build production

```bash
npm run build
# → dossier dist/
```

---

## 🐳 Déploiement sur VPS avec Dokploy

### Option A — Via Git (recommandé)

1. Push ce repo sur GitHub/GitLab
2. Dans Dokploy → **New Application** → **Git**
3. Colle l'URL du repo
4. Laisse Dokploy détecter le `Dockerfile` automatiquement
5. Configure le port : **80**
6. Lance le déploiement ✅

### Option B — Docker Compose manuel

```bash
# Sur ton VPS
git clone <ton-repo>
cd level-devil
docker-compose up -d
# → http://ton-vps-ip:3001
```

### Option C — Build local + upload

```bash
npm run build
# Upload le dossier dist/ sur ton VPS
# Sers-le avec Nginx directement
```

---

## 📁 Structure du projet

```
level-devil/
├── src/
│   ├── main.ts              # Config Phaser
│   ├── scenes/
│   │   ├── MenuScene.ts     # Écran d'accueil
│   │   ├── GameScene.ts     # Jeu principal
│   │   └── VictoryScene.ts  # Écran de victoire
│   ├── objects/
│   │   ├── Player.ts        # Joueur + physique
│   │   └── TrapManager.ts   # Système de pièges
│   ├── levels/
│   │   └── levels.ts        # 10 niveaux
│   └── types/
│       └── index.ts         # Types TypeScript
├── Dockerfile
├── docker-compose.yml
├── nginx.conf
├── vite.config.ts
└── tsconfig.json
```

## 🪤 Types de pièges disponibles

| Type | Description |
|------|-------------|
| `spike_instant` | Pic toujours visible, tue au contact |
| `spike_rising` | Pic caché qui surgit quand tu t'approches |
| `ceiling_crush` | Plafond qui s'effondre sur le joueur |
| `floor_drop` | Sol qui s'effondre quand on marche dessus |
| `wall_push` | Mur qui pousse vers les piques |
| `gravity_flip` | Zone qui inverse la gravité |

## ➕ Ajouter un niveau

Dans `src/levels/levels.ts`, ajoute un objet `LevelData` dans le tableau `LEVELS` :

```typescript
{
  id: 11,
  name: 'Mon niveau',
  background: 0x1a1a2e,
  playerStart: { x: 80, y: 480 },
  exitPos: { x: 720, y: 480 },
  platforms: [...],
  traps: [...]
}
```
