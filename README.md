# Rimjhim.ai — Static React Website

Pure static React + Vite marketing website (`client/`).

## Local Development
```bash
npm run install:all
npm run dev
```

## Production Build (`client/dist/`)
```bash
npm run build
```
Upload `client/dist/` to your server and point Nginx (`deploy/nginx-rimjhim.conf`) to it.
