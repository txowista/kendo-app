# Kendo Dojo · Reflejos y Katas (PWA)

Aplicación web progresiva (PWA) offline-first diseñada para entrenar los reflejos del dojo (izquierda/derecha, zonas *datotsu-bui*, conteo en japonés y ritmo de *suburi*, órdenes del sensei, etiqueta *reihō* y *Nippon Kendo Kata*).

## Desarrollo local

```bash
npm install
npm run dev      # http://localhost:5173
npm run dev:lan  # Accesible desde el móvil en la misma Wi-Fi
npm run build    # TypeScript check + build de producción en dist/
```

## Despliegue en GitHub Pages

El flujo [.github/workflows/deploy.yml](./.github/workflows/deploy.yml) compila la PWA al hacer `push` a `main` y la publica en GitHub Pages con rutas relativas (`base: './'`).
