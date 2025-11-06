# paperNative

Learning template for **Expo + React Native Paper** with **personalized design tokens** and a simple overlay system (Alert / Confirm / Modal / Toast). (WEB)

## Authors
- [@muhddaimann](https://www.github.com/muhddaimann)

## Quick Start
```bash
npm install
npm run dev - ios


paperWeb/
├─ app/
│  ├─ (sidebar)/
│  │  ├─ a/
│  │  │  ├─ _layout.tsx
│  │  │  └─ index.tsx
│  │  ├─ b/
│  │  │  ├─ _layout.tsx
│  │  │  └─ index.tsx
│  │  └─ _layout.tsx
│  ├─ _layout.tsx
│  └─ index.tsx
├─ assets/
│  ├─ images/
│  ├─ adaptive-icon.png
│  ├─ favicon.png
│  ├─ icon.png
│  └─ splash-icon.png
├─ components/
│  ├─ atom/
│  │  ├─ button.tsx
│  │  └─ text.tsx
│  ├─ molecule/
│  │  ├─ alert.tsx
│  │  ├─ confirm.tsx
│  │  ├─ modal.tsx
│  │  └─ toast.tsx
│  └─ shared/
│     └─ sidebar.tsx
├─ constants/
│  ├─ design.ts
│  └─ theme.ts
├─ contexts/
│  ├─ designContext.tsx
│  ├─ overlayContext.tsx
│  ├─ sidebarContext.tsx
│  └─ themeContext.tsx
├─ hooks/
│  ├─ useBlog.tsx
│  ├─ useOverlay.tsx
│  ├─ useSidebar.tsx
│  └─ useText.tsx
├─ .gitignore
├─ app.json
├─ expo-env.d.ts
├─ package-lock.json
├─ package.json
├─ README.md
└─ tsconfig.json

