# CalleLibreCDMX – Etapa 3 (CRUD con Firebase)

App móvil (React Native + Expo + TypeScript) con autenticación por correo y CRUD de reportes de
disponibilidad de estacionamiento en Cloud Firestore.

## 1. Requisitos
- Node.js 24 LTS o superior y npm (Expo SDK 58 lo requiere)
- Cuenta de Google y un proyecto en https://console.firebase.google.com
- Teléfono con la app **Expo Go** (o un emulador de Android Studio)

## 2. Configurar Firebase
1. Crea un proyecto y agrega una **App web** (ícono `</>`); copia su configuración.
2. En *Authentication → Método de acceso* habilita **Correo electrónico/contraseña**.
3. En *Firestore Database* crea la base en modo producción.
4. En la pestaña *Reglas* pega el contenido de `firestore.rules` y publícalo.
5. Copia `.env.example` a `.env` y llena los valores de la configuración.

## 3. Ejecutar
```bash
npm install
npx expo start        # escanea el QR con Expo Go
```

## 4. Pruebas
```bash
npm run typecheck     # análisis de tipos (tsc)
npm run lint          # análisis estático con ESLint + eslint-plugin-security
npm test              # pruebas unitarias (Jest)
npm audit             # vulnerabilidades de dependencias
```

## 5. Generar el APK (Android)
```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview    # al terminar entrega un enlace de descarga del .apk
```
(Para iOS se requiere cuenta de Apple Developer y `eas build -p ios`.)

## Estructura
- `src/services/reports.ts` – operaciones CRUD contra Firestore
- `src/validation.ts` – validación de datos de entrada
- `src/context/AuthContext.tsx` – autenticación
- `src/screens/` – Login, lista de reportes (Read/Delete) y formulario (Create/Update)
- `firestore.rules` – reglas de seguridad de la base de datos
